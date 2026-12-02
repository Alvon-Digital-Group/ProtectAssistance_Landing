import React from "react";
import { Link, Route } from "react-router-dom";
import "./LegalPages.css";

const COMPANY = {
  name: "ALVON DIGITAL GROUP",
  form: "SASU (Société par actions simplifiée à associé unique)",
  capital: "100 €",
  address: "165 rue Becquerel, 59500 Douai, France",
  siren: "103 919 999",
  siret: "103 919 999 00013",
  rcs: "Douai",
  vat: "FR69 103 919 999",
  president: "Alexandre Haezebrouck",
  email: "services.client.alvongroup@gmail.com",
  phone: "06 79 64 76 09",
};

const VERSION_DATE = "2 décembre 2026";

function LegalLayout({ title, intro, children }) {
  return (
    <div className="legal-page-shell legal-v2">
      <header className="header legal-header">
        <nav className="navbar container">
          <Link
            to="/"
            className="brand"
            aria-label="Protect Assistance – accueil"
          >
            <span className="legal-brand-mark" aria-hidden="true">
              PA
            </span>
            <div>
              <h1>Protect Assistance</h1>
              <p>Sécurité personnelle intelligente</p>
            </div>
          </Link>
          <Link to="/" className="legal-back-link">
            Retour au site
          </Link>
        </nav>
      </header>

      <main className="container legal-content legal-v2-content">
        <div className="legal-intro">
          <p className="eyebrow">Informations juridiques</p>
          <h2>{title}</h2>
          <p>{intro}</p>
          <p className="legal-version">Dernière mise à jour : {VERSION_DATE}</p>
        </div>

        <div className="legal-v2-sections">{children}</div>

        <nav
          className="legal-bottom-nav"
          aria-label="Autres documents juridiques"
        >
          <Link to="/mentions-legales">Mentions légales</Link>
          <Link to="/politique-confidentialite">
            Politique de confidentialité
          </Link>
          <Link to="/cgu">CGU</Link>
          <Link to="/cgv">CGV</Link>
        </nav>
      </main>
    </div>
  );
}

function LegalSection({ title, children }) {
  return (
    <section className="legal-card legal-v2-card">
      <h3>{title}</h3>
      <div className="legal-section-body">{children}</div>
    </section>
  );
}

export function MentionsLegalesPage() {
  return (
    <LegalLayout
      title="Mentions légales"
      intro="Les présentes mentions légales identifient l’éditeur du site protect-assistance.fr et les prestataires techniques utilisés pour le service Protect Assistance."
    >
      <LegalSection title="1. Éditeur du site">
        <p>
          <strong>Dénomination sociale :</strong> {COMPANY.name}
        </p>
        <p>
          <strong>Forme juridique :</strong> {COMPANY.form}
        </p>
        <p>
          <strong>Capital social :</strong> {COMPANY.capital}
        </p>
        <p>
          <strong>Siège social :</strong> {COMPANY.address}
        </p>
        <p>
          <strong>SIREN :</strong> {COMPANY.siren}
        </p>
        <p>
          <strong>SIRET :</strong> {COMPANY.siret}
        </p>
        <p>
          <strong>Immatriculation RCS :</strong> {COMPANY.rcs}
        </p>
        <p>
          <strong>Numéro de TVA intracommunautaire :</strong> {COMPANY.vat}
        </p>
        <p>
          <strong>Président :</strong> {COMPANY.president}
        </p>
        <p>
          <strong>Directeur de la publication :</strong> {COMPANY.president}
        </p>
        <p>
          <strong>Téléphone :</strong>{" "}
          <a href={`tel:${COMPANY.phone.replaceAll(" ", "")}`}>
            {COMPANY.phone}
          </a>
        </p>
        <p>
          <strong>E-mail :</strong>{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </p>
      </LegalSection>

      <LegalSection title="2. Hébergement du site et de l’application">
        <p>
          <strong>Frontend et interface du site :</strong> Vercel Inc.
        </p>
        <p>440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis.</p>
        <p>
          Site :{" "}
          <a href="https://vercel.com" target="_blank" rel="noreferrer">
            vercel.com
          </a>
        </p>
        <p>
          <strong>Backend et base de données :</strong> Render Services, Inc.
        </p>
        <p>
          525 Brannan Street, Suite 300, San Francisco, CA 94107, États-Unis.
        </p>
        <p>
          Site :{" "}
          <a href="https://render.com" target="_blank" rel="noreferrer">
            render.com
          </a>
        </p>
      </LegalSection>

      <LegalSection title="3. Nom de domaine">
        <p>
          <strong>Nom de domaine :</strong> protect-assistance.fr et
          www.protect-assistance.fr
        </p>
        <p>
          Le bureau d’enregistrement du nom de domaine est distinct du
          prestataire d’hébergement du site.
        </p>
      </LegalSection>

      <LegalSection title="4. Propriété intellectuelle">
        <p>
          Les textes, visuels, logos, graphismes et éléments de conception
          présents sur le site sont protégés par les règles applicables en
          matière de propriété intellectuelle. Toute reproduction,
          représentation ou réutilisation non autorisée est susceptible de
          porter atteinte aux droits de leurs titulaires.
        </p>
      </LegalSection>

      <LegalSection title="5. Contact">
        <p>
          Pour toute question concernant le site ou les services Protect
          Assistance, vous pouvez contacter ALVON DIGITAL GROUP :
        </p>
        <p>
          <strong>E-mail :</strong>{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </p>
        <p>
          <strong>Téléphone :</strong>{" "}
          <a href={`tel:${COMPANY.phone.replaceAll(" ", "")}`}>
            {COMPANY.phone}
          </a>
        </p>
        <p>
          <strong>Adresse :</strong> {COMPANY.address}
        </p>
      </LegalSection>
    </LegalLayout>
  );
}

export function PolitiqueConfidentialitePage() {
  return (
    <LegalLayout
      title="Politique de confidentialité"
      intro="Cette politique décrit les principales données personnelles susceptibles d’être traitées dans le cadre du site et de l’application Protect Assistance, les finalités de ces traitements et les droits des utilisateurs."
    >
      <LegalSection title="1. Responsable du traitement">
        <p>
          <strong>Responsable :</strong> {COMPANY.name}, {COMPANY.form}
        </p>
        <p>
          <strong>Adresse :</strong> {COMPANY.address}
        </p>
        <p>
          <strong>Président :</strong> {COMPANY.president}
        </p>
        <p>
          <strong>Contact :</strong>{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> –{" "}
          {COMPANY.phone}
        </p>
      </LegalSection>

      <LegalSection title="2. Données traitées">
        <ul>
          <li>
            <strong>Compte et identification :</strong> adresse e-mail,
            identifiants de connexion, informations de profil, date
            d’inscription et statut d’abonnement.
          </li>
          <li>
            <strong>Contacts d’urgence :</strong> nom, coordonnées et lien avec
            l’utilisateur, lorsque ces informations sont renseignées.
          </li>
          <li>
            <strong>Alertes :</strong> type, date, heure, statut et informations
            nécessaires à leur transmission et à leur consultation.
          </li>
          <li>
            <strong>Localisation :</strong> coordonnées GPS et horodatages
            lorsqu’une fonction de localisation est activée et autorisée.
          </li>
          <li>
            <strong>Données du téléphone :</strong> type d’appareil, version du
            système d’exploitation et journaux techniques nécessaires au
            diagnostic et à la sécurité.
          </li>
          <li>
            <strong>Abonnement et facturation :</strong> formule choisie, statut
            du paiement et informations de facturation traitées dans le cadre de
            l’abonnement.
          </li>
          <li>
            <strong>Informations de santé :</strong> informations éventuellement
            renseignées par l’utilisateur dans les champs de profil ou utilisées
            par certaines fonctionnalités, lorsque ces fonctionnalités sont
            activées.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Finalités du traitement">
        <p>
          Les données sont utilisées pour créer et gérer les comptes, fournir
          les fonctions d’alerte et de localisation demandées, transmettre les
          alertes aux contacts désignés, gérer les abonnements et la
          facturation, répondre aux demandes d’assistance, prévenir les abus et
          assurer la sécurité technique du service.
        </p>
        <p>
          Les traitements sont réalisés dans la mesure nécessaire à la
          fourniture du service, au respect des obligations légales, à la
          sécurité du service ou sur la base du consentement lorsque celui-ci
          est requis.
        </p>
      </LegalSection>

      <LegalSection title="4. Géolocalisation et alertes">
        <p>
          Lorsqu’un utilisateur active une fonctionnalité de localisation ou
          déclenche une alerte, l’application peut traiter sa position GPS afin
          de la transmettre aux contacts d’urgence qu’il a enregistrés et
          désignés.
        </p>
        <p>
          Pendant une alerte active, la position peut être actualisée et
          transmise à nouveau selon le fonctionnement de l’application, les
          autorisations accordées, l’état du téléphone, la disponibilité du GPS
          et celle du réseau.
        </p>
        <p>
          Le suivi en arrière-plan dépend des autorisations accordées et des
          possibilités techniques du système d’exploitation. Il peut être limité
          par les réglages du téléphone, l’économie d’énergie ou l’absence de
          réseau.
        </p>
      </LegalSection>

      <LegalSection title="5. Fonctionnement des SMS">
        <p>
          Les SMS liés aux fonctionnalités de Protect Assistance sont envoyés
          directement depuis le téléphone mobile de l’utilisateur, au moyen de
          son appareil et de son propre forfait mobile, selon les
          fonctionnalités activées.
        </p>
        <p>
          ALVON DIGITAL GROUP n’utilise pas de prestataire SMS externe pour ces
          envois et ne prend pas en charge les frais d’envoi. Les éventuels
          coûts dépendent du forfait mobile et des conditions appliquées par
          l’opérateur de l’utilisateur.
        </p>
        <p>
          Lors des tests sur un forfait mobile personnel, il est recommandé
          d’éviter d’enchaîner plusieurs envois de SMS d’affilée, car certains
          opérateurs appliquent des filtres anti-spam automatiques.
        </p>
      </LegalSection>

      <LegalSection title="6. Destinataires et prestataires techniques">
        <p>
          Les informations d’alerte et de localisation peuvent être communiquées
          aux contacts d’urgence désignés par l’utilisateur, dans la mesure
          nécessaire aux fonctionnalités activées.
        </p>
        <p>
          <strong>Frontend et site web :</strong> Vercel Inc., pour
          l’hébergement et la diffusion de l’interface du site.
        </p>
        <p>
          <strong>Backend et base de données :</strong> Render Services, Inc.,
          pour l’hébergement du backend et de la base de données.
        </p>
        <p>
          <strong>Paiements et abonnements :</strong> Stripe, pour le traitement
          des paiements et la gestion des abonnements, conformément au parcours
          de souscription décrit par ALVON DIGITAL GROUP.
        </p>
        <p>
          <strong>Mode maintenance du site :</strong> le code du site fourni
          utilise également Supabase pour lire et enregistrer le paramètre de
          mode maintenance lorsque les variables de configuration Supabase sont
          renseignées.
        </p>
        <p>
          ALVON DIGITAL GROUP ne vend ni ne loue les données personnelles des
          utilisateurs à des tiers.
        </p>
      </LegalSection>

      <LegalSection title="7. Localisation et transferts de données">
        <p>
          Les services Vercel et Render sont fournis par des sociétés établies
          aux États-Unis. La localisation effective des données dépend des
          régions et configurations sélectionnées pour les différents services.
        </p>
        <p>
          Lorsque des données personnelles sont transférées en dehors de
          l’Espace économique européen, ces transferts doivent être encadrés par
          les garanties prévues par la réglementation applicable, notamment une
          décision d’adéquation ou des clauses contractuelles types lorsque
          celles-ci sont requises.
        </p>
      </LegalSection>

      <LegalSection title="8. Durées de conservation">
        <ul>
          <li>
            <strong>Données de compte :</strong> pendant la durée d’utilisation
            du service, puis suppression dans un délai maximum de 30 jours après
            la clôture du compte.
          </li>
          <li>
            <strong>Données de facturation et transactions :</strong> 10 ans,
            conformément aux obligations comptables applicables.
          </li>
          <li>
            <strong>Journaux techniques et de sécurité :</strong> 12 mois.
          </li>
        </ul>
        <p>
          Les autres données sont conservées pendant la durée nécessaire aux
          finalités pour lesquelles elles sont traitées, sous réserve des
          obligations légales applicables.
        </p>
      </LegalSection>

      <LegalSection title="9. Vos droits et suppression du compte">
        <p>
          Conformément au RGPD, vous disposez, dans les conditions prévues par
          la réglementation, de droits d’accès, de rectification, d’effacement,
          de limitation du traitement, d’opposition et, lorsque les conditions
          sont réunies, de portabilité.
        </p>
        <p>
          Pour exercer vos droits, vous pouvez contacter ALVON DIGITAL GROUP à
          l’adresse <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
        </p>
        <p>
          Vous pouvez demander la suppression de votre compte depuis
          l’application, dans Paramètres puis « Supprimer mon compte », ou par
          e-mail à l’adresse indiquée ci-dessus. La suppression intervient dans
          un délai maximum de 30 jours, sous réserve des obligations légales de
          conservation.
        </p>
        <p>
          Vous pouvez également adresser une réclamation à la CNIL :{" "}
          <a href="https://www.cnil.fr/" target="_blank" rel="noreferrer">
            www.cnil.fr
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="10. Cookies et stockage local">
        <p>
          Selon les informations communiquées par ALVON DIGITAL GROUP, le site
          n’utilise pas de cookies publicitaires ni d’outils de mesure
          d’audience.
        </p>
        <p>
          Le code du site utilise le stockage local du navigateur (localStorage)
          pour mémoriser le paramètre technique du mode maintenance lorsque le
          service distant de configuration n’est pas disponible. Ce stockage
          n’est pas utilisé pour établir un profil publicitaire ou mesurer
          l’audience.
        </p>
      </LegalSection>

      <LegalSection title="11. Sécurité et mise à jour">
        <p>
          ALVON DIGITAL GROUP met en œuvre des mesures techniques et
          organisationnelles adaptées pour protéger les données contre les accès
          non autorisés, la perte, l’altération ou la divulgation. Les
          communications avec les services sont sécurisées par HTTPS lorsque
          cette connexion est disponible.
        </p>
        <p>
          La présente politique peut être mise à jour pour refléter les
          évolutions du service, de son architecture ou des traitements de
          données. La date de dernière mise à jour figure en haut de page.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}

export function CguPage() {
  return (
    <LegalLayout
      title="Conditions générales d’utilisation"
      intro="Les présentes conditions définissent les règles d’accès et d’utilisation du site et de l’application Protect Assistance."
    >
      <LegalSection title="1. Éditeur et objet du service">
        <p>
          Protect Assistance est un service édité par {COMPANY.name},{" "}
          {COMPANY.form}, dont le siège est situé {COMPANY.address}. Contact :{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
        </p>
        <p>
          Le service propose des fonctionnalités d’assistance et d’alerte
          permettant à un utilisateur de prévenir les contacts qu’il a
          préalablement enregistrés.
        </p>
      </LegalSection>
      <LegalSection title="2. Compte utilisateur et contacts d’urgence">
        <p>
          L’utilisateur s’engage à fournir des informations exactes, à préserver
          la confidentialité de ses moyens d’accès et à maintenir à jour ses
          coordonnées ainsi que celles de ses contacts d’urgence.
        </p>
        <p>
          L’utilisateur doit informer les personnes qu’il enregistre comme
          contacts d’urgence et s’assurer qu’il dispose des autorisations
          nécessaires pour communiquer leurs coordonnées à l’application.
        </p>
      </LegalSection>
      <LegalSection title="3. Déclenchement des alertes">
        <p>
          Selon les fonctionnalités disponibles et activées, une alerte peut
          être déclenchée depuis un bouton SOS, une phrase secrète, un
          secouement du téléphone, un mouvement détecté ou un autre mécanisme
          proposé dans l’application.
        </p>
        <p>
          Lorsqu’une alerte est déclenchée, les informations prévues par la
          configuration du compte, dont la position GPS si cette fonction est
          activée, peuvent être transmises aux contacts d’urgence enregistrés.
        </p>
      </LegalSection>
      <LegalSection title="4. SMS et frais opérateur">
        <p>
          Les SMS liés aux fonctions de l’application sont envoyés depuis le
          téléphone et le forfait mobile de l’utilisateur. ALVON DIGITAL GROUP
          ne prend pas en charge les frais éventuels facturés par l’opérateur
          mobile. Les conditions et coûts dépendent du forfait de l’utilisateur.
        </p>
      </LegalSection>
      <LegalSection title="5. Autorisations du téléphone">
        <p>
          Certaines fonctionnalités peuvent nécessiter des autorisations de
          localisation, de notifications, de microphone, de caméra ou de
          capteurs de mouvement. L’utilisateur peut gérer ces autorisations dans
          les paramètres de son appareil. Leur refus ou leur retrait peut
          empêcher ou limiter les fonctions correspondantes.
        </p>
      </LegalSection>
      <LegalSection title="6. Limites techniques et disponibilité">
        <p>
          Le fonctionnement du service dépend notamment du téléphone, de sa
          batterie, du GPS, du réseau mobile ou Wi-Fi, des autorisations
          accordées, des opérateurs et des systèmes d’exploitation. Une alerte
          ou une mise à jour de position peut être retardée, interrompue ou ne
          pas être transmise.
        </p>
        <p>
          Protect Assistance ne garantit pas une disponibilité permanente ni une
          transmission systématique et instantanée des alertes. L’utilisateur
          doit conserver un moyen alternatif de demander de l’aide.
        </p>
      </LegalSection>
      <LegalSection title="7. Le service ne remplace pas les secours publics">
        <p>
          Protect Assistance ne remplace ni les services publics de secours, ni
          les forces de l’ordre, ni un dispositif médical ou de téléassistance
          réglementé. En cas de danger immédiat, l’utilisateur ou son entourage
          doit contacter directement les services d’urgence compétents.
        </p>
        <p>
          Sauf indication expresse dans l’application, le déclenchement d’une
          alerte Protect Assistance ne signifie pas qu’un service public de
          secours a été automatiquement contacté.
        </p>
      </LegalSection>
      <LegalSection title="8. Utilisation loyale et sécurité">
        <p>
          L’utilisateur s’engage à ne pas utiliser le service pour transmettre
          de fausses alertes, harceler un tiers, porter atteinte aux droits
          d’autrui ou perturber le fonctionnement du service.
        </p>
      </LegalSection>
      <LegalSection title="9. Suspension et évolution du service">
        <p>
          ALVON DIGITAL GROUP peut faire évoluer, maintenir ou suspendre
          temporairement tout ou partie du service pour des raisons techniques,
          de sécurité ou de conformité, dans les limites prévues par la
          réglementation et les contrats applicables.
        </p>
      </LegalSection>
      <LegalSection title="10. Données personnelles et droit applicable">
        <p>
          Les traitements de données personnelles sont décrits dans la{" "}
          <Link to="/politique-confidentialite">
            Politique de confidentialité
          </Link>
          . Les présentes CGU sont soumises au droit français, sous réserve des
          règles impératives applicables aux consommateurs.
        </p>
        <p>
          Pour toute question :{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> –{" "}
          {COMPANY.phone}.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}

export function CgvPage() {
  return (
    <LegalLayout
      title="Conditions générales de vente"
      intro="Les présentes conditions encadrent la souscription et l’utilisation des offres payantes Protect Assistance."
    >
      <LegalSection title="1. Vendeur et champ d’application">
        <p>
          Le vendeur est {COMPANY.name}, {COMPANY.form}, dont le siège social
          est situé {COMPANY.address}, immatriculée sous le numéro SIRET{" "}
          {COMPANY.siret}. Contact :{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> –{" "}
          {COMPANY.phone}.
        </p>
        <p>
          Les présentes CGV s’appliquent aux souscriptions réalisées par les
          consommateurs sur le site ou dans l’application, sous réserve des
          dispositions impératives du droit applicable.
        </p>
      </LegalSection>
      <LegalSection title="2. Offres et prix">
        <p>
          Les tarifs communiqués par ALVON DIGITAL GROUP sont exprimés en euros
          TTC :
        </p>
        <ul>
          <li>
            <strong>À la carte :</strong> 7 € TTC par mois ou 84 € TTC par an,
            avec paiement annuel en une seule fois.
          </li>
          <li>
            <strong>Essentielle :</strong> 19 € TTC par mois ou 228 € TTC par
            an, avec paiement annuel en une seule fois.
          </li>
          <li>
            <strong>Pack Familial :</strong> 30 € TTC par mois ou 360 € TTC par
            an, avec paiement annuel en une seule fois.
          </li>
          <li>
            <strong>Premium :</strong> 39 € TTC par mois ou 468 € TTC par an,
            avec paiement annuel en une seule fois.
          </li>
        </ul>
      </LegalSection>
      <LegalSection title="3. Période d’essai gratuite">
        <p>
          Une période d’essai gratuite de 7 jours est proposée avant toute
          facturation. À l’issue de cette période, l’abonnement choisi est
          automatiquement facturé selon la périodicité sélectionnée, sauf
          résiliation effectuée avant la fin de la période d’essai.
        </p>
      </LegalSection>
      <LegalSection title="4. Commande et paiement">
        <p>
          Le paiement des abonnements est effectué par carte bancaire au moyen
          de la solution de paiement sécurisée Stripe. Les informations de
          paiement sont traitées par le prestataire de paiement selon ses
          propres conditions et règles de sécurité.
        </p>
        <p>
          Le montant et la périodicité applicables sont ceux présentés à
          l’utilisateur au moment de la souscription et récapitulés avant la
          validation du paiement.
        </p>
      </LegalSection>
      <LegalSection title="5. Durée, renouvellement et résiliation">
        <p>
          Les abonnements sont proposés selon une périodicité mensuelle ou
          annuelle, au choix de l’utilisateur. Le renouvellement est tacite
          selon la périodicité sélectionnée lors de la souscription.
        </p>
        <p>
          La résiliation est possible à tout moment et sans frais depuis les
          paramètres de l’application, via le portail client Stripe. En cas de
          résiliation pendant la période d’essai, aucun montant n’est prélevé.
        </p>
        <p>
          Une fois l’abonnement actif, la résiliation prend effet à l’échéance
          de la période en cours déjà payée. La période mensuelle ou annuelle
          entamée n’est pas remboursée au prorata, sous réserve des droits
          impératifs du consommateur.
        </p>
      </LegalSection>
      <LegalSection title="6. Droit de rétractation">
        <p>
          Le consommateur bénéficie des droits de rétractation prévus par le
          Code de la consommation pour les contrats conclus à distance. Lorsque
          l’exécution du service numérique commence avant la fin du délai de
          rétractation, les conditions légales relatives à la demande expresse
          du consommateur et à la reconnaissance de ses droits s’appliquent.
        </p>
        <p>
          Pour toute demande relative à une souscription ou à une rétractation,
          le client peut contacter ALVON DIGITAL GROUP à l’adresse{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
        </p>
      </LegalSection>
      <LegalSection title="7. Réclamations et médiation de la consommation">
        <p>
          Pour toute réclamation, le client peut contacter ALVON DIGITAL GROUP
          par écrit à l’adresse{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> ou par
          téléphone au {COMPANY.phone} afin de rechercher une solution amiable.
        </p>
        <p>
          ALVON DIGITAL GROUP doit permettre au consommateur d’accéder à un
          dispositif de médiation de la consommation et communiquer les
          coordonnées du médiateur compétent dans les conditions prévues par le
          Code de la consommation.
        </p>
      </LegalSection>
      <LegalSection title="8. Fonctionnement du service et limites">
        <p>
          Le service dépend du téléphone, de la batterie, du GPS, du réseau, des
          autorisations et des services de tiers. Une alerte peut être retardée,
          interrompue ou ne pas être transmise.
        </p>
        <p>
          Protect Assistance ne remplace pas les services publics de secours. En
          cas de danger immédiat, le client doit contacter directement les
          services d’urgence compétents.
        </p>
      </LegalSection>
      <LegalSection title="9. Droit applicable">
        <p>
          Les présentes CGV sont soumises au droit français, sans priver le
          consommateur des dispositions impératives protectrices dont il
          bénéficie.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}

export function LegalRoutes() {
  return (
    <>
      <Route path="/mentions-legales" element={<MentionsLegalesPage />} />
      <Route
        path="/politique-confidentialite"
        element={<PolitiqueConfidentialitePage />}
      />
      <Route path="/cgu" element={<CguPage />} />
      <Route path="/cgv" element={<CgvPage />} />
      <Route path="/mentions-legales.html" element={<MentionsLegalesPage />} />
      <Route
        path="/politique-confidentialite.html"
        element={<PolitiqueConfidentialitePage />}
      />
      <Route path="/cgu.html" element={<CguPage />} />
      <Route path="/cgv.html" element={<CgvPage />} />
    </>
  );
}

export function LegalFooterLinks() {
  return (
    <div className="footer-links">
      <Link to="/mentions-legales">Mentions légales</Link>
      <Link to="/politique-confidentialite">Politique de confidentialité</Link>
      <Link to="/cgu">Conditions générales d’utilisation</Link>
      <Link to="/cgv">Conditions générales de vente</Link>
    </div>
  );
}

export function LegalConsentFields({ includeSalesTerms = false }) {
  return (
    <div className="legal-consent-fields">
      <label>
        <input type="checkbox" name="acceptCgu" required />
        <span>
          J’accepte les{" "}
          <Link to="/cgu" target="_blank" rel="noreferrer">
            Conditions générales d’utilisation
          </Link>
          .
        </span>
      </label>
      <p>
        Consultez notre{" "}
        <Link to="/politique-confidentialite" target="_blank" rel="noreferrer">
          Politique de confidentialité
        </Link>{" "}
        pour comprendre comment vos données sont utilisées.
      </p>
      {includeSalesTerms && (
        <label>
          <input type="checkbox" name="acceptCgv" required />
          <span>
            J’accepte les{" "}
            <Link to="/cgv" target="_blank" rel="noreferrer">
              Conditions générales de vente
            </Link>
            .
          </span>
        </label>
      )}
    </div>
  );
}
