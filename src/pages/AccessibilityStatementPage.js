// src/pages/AccessibilityStatementPage.js
import React from 'react';
import { Typography, Box, Button, Link } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';

const AccessibilityStatementPage = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        p: { xs: 2, sm: 3 },
        maxWidth: 800,
        mx: 'auto',
        backgroundColor: 'white',
        borderRadius: 2,
        boxShadow: 3,
      }}
    >
      <Helmet>
        <title>Home | Vzw kompas</title>
      </Helmet>
      <Typography variant="h4" gutterBottom>
        Toegankelijkheidsverklaring
      </Typography>

      <Typography variant="body1" sx={{ mb: 2 }}>
        Kompass verbindt zich ertoe deze site toegankelijk te maken, in
        overeenstemming met de volgende wetgeving: Bestuursdecreet van 7
        december 2018 (Vlaanderen).
      </Typography>

      <Typography variant="body1" sx={{ mb: 2 }}>
        Deze toegankelijkheidsverklaring is van toepassing op:
      </Typography>

      <ul>
        <li>
          <Typography variant="body1" sx={{ mb: 2 }}>
            Website:{' '}
            <Link
              href="https://www.bakkerij.pjotrbrunain.ikdoeict.be"
              target="_blank"
              rel="noopener noreferrer"
              color="secondary"
            >
              https://www.brood.lucavandenweghe.ikdoeict.be
            </Link>
          </Typography>
        </li>
      </ul>

      <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
        Nalevingsstatus
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        Deze website is grotendeels compliant zoals hieronder beschreven.
        Verbeteringen zijn doorgevoerd op basis van recente analyses en audits.
      </Typography>

      <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
        Interne en externe audits
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        Een uitgebreide interne toegankelijkheidsaudit is uitgevoerd. Hiervoor
        zijn de volgende tools en methoden gebruikt:
      </Typography>
      <ul>
        <li>
          <Typography variant="body1" sx={{ mb: 1 }}>
            SEO-optimalisatie
          </Typography>
        </li>
        <li>
          <Typography variant="body1" sx={{ mb: 1 }}>
            <Link
              href="https://validator.w3.org/"
              target="_blank"
              rel="noopener noreferrer"
              color="secondary"
            >
              W3C Validator
            </Link>{' '}
            voor HTML-validatie
          </Typography>
        </li>
        <li>
          <Typography variant="body1" sx={{ mb: 1 }}>
            Axe DevTools voor toegankelijkheidsscores
          </Typography>
        </li>
        <li>
          <Typography variant="body1" sx={{ mb: 1 }}>
            Google Lighthouse voor prestatie- en toegankelijkheidsanalyse
          </Typography>
        </li>
      </ul>
      <Typography variant="body1" sx={{ mb: 2 }}>
        De laatste audit vond plaats op <strong>20 november 2024</strong>.
      </Typography>

      <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
        Contactgegevens
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        Als u vragen of opmerkingen heeft over de toegankelijkheid van onze
        website/applicatie, kunt u contact opnemen met:
      </Typography>
      <Typography variant="body1">
        <Link
          href="mailto:luca.vandenweghe@student.odisee.be"
          color="secondary"
        >
          luca.vandenweghe@student.odisee.be
        </Link>
      </Typography>
      <Typography variant="body1" sx={{ mb: 2, mt: 2 }}>
        Als de bovenstaande service niet reageert, kunt u contact opnemen met de
        volgende controle-instantie:
      </Typography>
      <Typography variant="body1">
        <Link href="mailto:info@kompass.be" color="secondary">
          info@kompass.be
        </Link>
      </Typography>

      <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
        Verbeteringsplan
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        Onze website heeft de volgende verbeteringen ondergaan of gepland staan:
      </Typography>
      <ul>
        <li>
          <Typography variant="body1" sx={{ mb: 1 }}>
            Implementatie van JWT-authenticatie voor beveiligde toegang
          </Typography>
        </li>
        <li>
          <Typography variant="body1" sx={{ mb: 1 }}>
            Een visueel toegankelijk dashboard voor zowel gebruikers als
            beheerders
          </Typography>
        </li>
        <li>
          <Typography variant="body1" sx={{ mb: 1 }}>
            Optimalisatie van de <strong>PickUpPage</strong> en andere paginas
            om beter gegevensbeheer mogelijk te maken
          </Typography>
        </li>
        <li>
          <Typography variant="body1" sx={{ mb: 1 }}>
            Het toevoegen van gestructureerde data voor SEO-doeleinden
          </Typography>
        </li>
        <li>
          <Typography variant="body1" sx={{ mb: 1 }}>
            Compatibiliteit met desktop, tablet en mobiel voor alle
            functionaliteiten
          </Typography>
        </li>
      </ul>

      <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
        Herzieningen
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        Deze verklaring is opgesteld op <strong>08/11/2024</strong>.
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        De laatste herziening van de verklaring vond plaats op{' '}
        <strong>20/11/2024</strong>.
      </Typography>

      {/* Back Button */}
      <Box sx={{ mt: 3 }}>
        <Button variant="contained" onClick={() => navigate(-1)}>
          Terug
        </Button>
      </Box>
    </Box>
  );
};

export default AccessibilityStatementPage;
