<?php
/* ═══════════════════════════════════════════════════════════
   LYSOA — envoi du formulaire de contact (contact.html)
   Envoie un e-mail avec la fonction mail() de PHP (o2switch),
   le CV éventuel en pièce jointe. Rien n'est enregistré sur le serveur.
   ═══════════════════════════════════════════════════════════ */

// ── Réglages ─────────────────────────────────────────────
const DESTINATAIRE = 'lysoa.martinique@gmail.com';
// Expéditeur : une adresse du domaine lysoa-ea.com (à créer dans le cPanel
// o2switch), sinon les messages risquent d'arriver en spam.
const EXPEDITEUR   = 'site@lysoa-ea.com';
const DELAI_MIN    = 4;                 // secondes minimum entre l'ouverture et l'envoi
const DELAI_MAX    = 60 * 60 * 24;      // formulaire ouvert depuis plus de 24 h : refusé
const CV_MAX       = 5 * 1024 * 1024;   // 5 Mo
const CV_TYPES     = [
    'pdf'  => ['application/pdf'],
    'doc'  => ['application/msword', 'application/x-ole-storage', 'application/CDFV2', 'application/vnd.ms-office'],
    'docx' => ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/zip'],
    'odt'  => ['application/vnd.oasis.opendocument.text', 'application/zip'],
];
const MOTIFS = ['devis' => 'Demande de devis', 'candidature' => 'Candidature', 'question' => 'Question'];

function retour(string $page): void {
    header('Location: ' . $page, true, 303);
    exit;
}
function erreur(string $code): void {
    retour('contact.html?erreur=' . $code . '#formulaire');
}
function propre(string $v, int $max = 200): string {
    // supprime les retours à la ligne (protection contre l'injection d'en-têtes)
    $v = trim(preg_replace('/[\r\n\t]+/', ' ', $v));
    return mb_substr($v, 0, $max);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    retour('contact.html');
}

// ── Anti-robot ───────────────────────────────────────────
if (!empty($_POST['site_web'])) {
    retour('merci.html');                      // robot : on fait comme si tout allait bien
}
$ouverture = (int)($_POST['ouverture'] ?? 0);
$ecoule = time() - $ouverture;
if ($ouverture <= 0 || $ecoule < DELAI_MIN || $ecoule > DELAI_MAX) {
    erreur('robot');
}

// ── Champs ───────────────────────────────────────────────
$motif      = $_POST['motif'] ?? '';
$nom        = propre($_POST['nom'] ?? '', 120);
$email      = propre($_POST['email'] ?? '', 160);
$telephone  = propre($_POST['telephone'] ?? '', 30);
$entreprise = propre($_POST['entreprise'] ?? '', 160);
$message    = trim(mb_substr((string)($_POST['message'] ?? ''), 0, 8000));
$accord     = ($_POST['consentement'] ?? '') === 'oui';

if (!isset(MOTIFS[$motif]) || $nom === '' || $message === '' || !$accord
    || !filter_var($email, FILTER_VALIDATE_EMAIL)
    || ($telephone !== '' && !preg_match('/^[0-9 +().-]{6,20}$/', $telephone))) {
    erreur('champs');
}

// ── CV facultatif ────────────────────────────────────────
$cv = null;
if (isset($_FILES['cv']) && $_FILES['cv']['error'] !== UPLOAD_ERR_NO_FILE) {
    $f = $_FILES['cv'];
    if ($f['error'] !== UPLOAD_ERR_OK || $f['size'] <= 0 || $f['size'] > CV_MAX || !is_uploaded_file($f['tmp_name'])) {
        erreur('fichier');
    }
    $ext = strtolower(pathinfo($f['name'], PATHINFO_EXTENSION));
    $mime = (new finfo(FILEINFO_MIME_TYPE))->file($f['tmp_name']);
    if (!isset(CV_TYPES[$ext]) || !in_array($mime, CV_TYPES[$ext], true)) {
        erreur('fichier');
    }
    $base = preg_replace('/[^A-Za-z0-9_-]+/', '-', pathinfo($f['name'], PATHINFO_FILENAME));
    $cv = [
        'nom'     => 'CV-' . trim(mb_substr($base, 0, 60), '-') . '.' . $ext,
        'mime'    => $mime === 'application/zip' ? CV_TYPES[$ext][0] : $mime,
        'contenu' => file_get_contents($f['tmp_name']),
    ];
}

// ── Construction de l'e-mail ─────────────────────────────
$sujet = 'Site LYSOA : ' . MOTIFS[$motif] . ' de ' . $nom;
$texte = "Nouveau message depuis le formulaire du site lysoa-ea.com\n\n"
       . "Motif      : " . MOTIFS[$motif] . "\n"
       . "Nom        : " . $nom . "\n"
       . "E-mail     : " . $email . "\n"
       . "Téléphone  : " . ($telephone ?: '—') . "\n"
       . "Entreprise : " . ($entreprise ?: '—') . "\n"
       . "CV joint   : " . ($cv ? $cv['nom'] : 'non') . "\n"
       . "Accord RGPD donné le " . date('d/m/Y à H:i') . "\n\n"
       . "Message :\n" . $message . "\n";

$entetes = [
    'From: Site LYSOA <' . EXPEDITEUR . '>',
    'Reply-To: =?UTF-8?B?' . base64_encode($nom) . '?= <' . $email . '>',
    'MIME-Version: 1.0',
    'X-Mailer: LYSOA',
];

if ($cv) {
    $sep = 'lysoa_' . bin2hex(random_bytes(12));
    $entetes[] = 'Content-Type: multipart/mixed; boundary="' . $sep . '"';
    $corps = "--$sep\r\n"
           . "Content-Type: text/plain; charset=UTF-8\r\n"
           . "Content-Transfer-Encoding: base64\r\n\r\n"
           . chunk_split(base64_encode($texte)) . "\r\n"
           . "--$sep\r\n"
           . 'Content-Type: ' . $cv['mime'] . '; name="' . $cv['nom'] . "\"\r\n"
           . "Content-Transfer-Encoding: base64\r\n"
           . 'Content-Disposition: attachment; filename="' . $cv['nom'] . "\"\r\n\r\n"
           . chunk_split(base64_encode($cv['contenu'])) . "\r\n"
           . "--$sep--\r\n";
} else {
    $entetes[] = 'Content-Type: text/plain; charset=UTF-8';
    $entetes[] = 'Content-Transfer-Encoding: base64';
    $corps = chunk_split(base64_encode($texte));
}

$ok = mail(
    DESTINATAIRE,
    '=?UTF-8?B?' . base64_encode($sujet) . '?=',
    $corps,
    implode("\r\n", $entetes),
    '-f' . EXPEDITEUR
);

$ok ? retour('merci.html') : erreur('envoi');
