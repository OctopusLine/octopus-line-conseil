import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales · Octopus Line Conseil",
  description: "Mentions légales et politique de confidentialité du site Octopus Line Conseil.",
};

const h2 = { fontSize: "1.2rem", fontWeight: 800, color: "#fff", margin: "2.2rem 0 0.8rem" } as const;
const p = { lineHeight: 1.8, color: "rgba(255,255,255,0.75)", margin: "0 0 0.6rem" } as const;

export default function MentionsLegales() {
  return (
    <main style={{ background: "#020b18", color: "#fff", minHeight: "100vh", padding: "6vw 6%", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ maxWidth: "820px", margin: "0 auto" }}>
        <a href="/" style={{ color: "#00bfff", textDecoration: "none", fontSize: "0.9rem" }}>← Retour au site</a>
        <h1 style={{ fontSize: "2rem", fontWeight: 900, margin: "1.5rem 0 0.5rem" }}>Mentions légales</h1>

        <h2 style={h2}>Éditeur du site</h2>
        <p style={p}>Octopus Line Conseil, société par actions simplifiée à associé unique au capital de 100 euros.</p>
        <p style={p}>Immatriculée au registre du commerce et des sociétés d&apos;Antibes sous le numéro 894 690 403.</p>
        <p style={p}>Contact : <a href="mailto:contact@octopus-line-conseil.com" style={{ color: "#00bfff" }}>contact@octopus-line-conseil.com</a></p>
        <p style={p}>Directeur de la publication : Woilide Nagmar, Président.</p>

        <h2 style={h2}>Hébergement</h2>
        <p style={p}>Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis — vercel.com</p>

        <h2 style={h2}>Propriété intellectuelle</h2>
        <p style={p}>Les textes, le logo et les éléments graphiques du site sont la propriété d&apos;Octopus Line Conseil. Toute reproduction sans autorisation écrite préalable est interdite. Les noms et marques de tiers cités restent la propriété de leurs titulaires.</p>

        <h2 style={h2}>Données personnelles</h2>
        <p style={p}><strong>Responsable du traitement :</strong> Octopus Line Conseil, représentée par son Président.</p>
        <p style={p}><strong>Données collectées :</strong> les informations saisies dans le formulaire de contact (nom, e-mail, téléphone, entreprise, objet et contenu de la demande).</p>
        <p style={p}><strong>Finalité et base légale :</strong> répondre à votre demande, sur la base de votre consentement. Vos données ne sont ni revendues ni utilisées à d&apos;autres fins.</p>
        <p style={p}><strong>Destinataires :</strong> Octopus Line Conseil uniquement. Les messages transitent par le service Formspree (Formspree Inc., États-Unis), qui agit en qualité de sous-traitant.</p>
        <p style={p}><strong>Durée de conservation :</strong> trois ans à compter du dernier échange.</p>
        <p style={p}><strong>Vos droits :</strong> vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, d&apos;opposition, de limitation et de portabilité de vos données, ainsi que du droit de retirer votre consentement à tout moment. Pour les exercer, écrivez à <a href="mailto:contact@octopus-line-conseil.com" style={{ color: "#00bfff" }}>contact@octopus-line-conseil.com</a>. Vous pouvez également introduire une réclamation auprès de la CNIL (cnil.fr).</p>

        <h2 style={h2}>Cookies</h2>
        <p style={p}>Le site ne dépose aucun cookie publicitaire ni de mesure d&apos;audience.</p>

        <p style={{ ...p, marginTop: "2.5rem", fontSize: "0.8rem", color: "rgba(255,255,255,0.4)" }}>Dernière mise à jour : décembre 2026.</p>
      </div>
    </main>
  );
}
