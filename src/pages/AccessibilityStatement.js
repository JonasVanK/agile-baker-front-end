// src/pages/AccessibilityStatement.js
import React from 'react';
import { Typography, Box, Button, Link } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const AccessibilityStatement = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ p: { xs: 2, sm: 3 }, maxWidth: 800, mx: 'auto' }}>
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
              href="https://www.brood.lucavandenweghe.ikdoeict.be"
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
        Deze website is volledig compliant zoals hieronder beschreven. Dit
        betekent dat we alle relevante toegankelijkheidscriteria hebben
        geïmplementeerd om een optimale gebruikerservaring te garanderen.
      </Typography>

      <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
        Toegankelijkheidsonderzoek
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        Er is een interne toegankelijkheidsaudit uitgevoerd. Deze audit was een
        diepgaande analyse en omvatte testen met hulpmiddelen zoals Axe
        DevTools, Lighthouse, en handmatige inspectie.
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        De volgende methoden zijn gebruikt om de toegankelijkheid van deze site
        te beoordelen:
      </Typography>
      <ul>
        <li>
          <Typography variant="body1" sx={{ mb: 1 }}>
            Automatische testen met Axe DevTools en Lighthouse
          </Typography>
        </li>
        <li>
          <Typography variant="body1" sx={{ mb: 1 }}>
            Handmatige inspectie
          </Typography>
        </li>
        <li>
          <Typography variant="body1" sx={{ mb: 1 }}>
            Visuele inspectie
          </Typography>
        </li>
      </ul>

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
        We blijven voortdurend werken aan het verbeteren van de toegankelijkheid
        van onze website. Onze toekomstige plannen omvatten:
      </Typography>
      <ul>
        <li>
          <Typography variant="body1" sx={{ mb: 1 }}>
            SEO-optimalisatie
          </Typography>
        </li>
        <li>
          <Typography variant="body1" sx={{ mb: 1 }}>
            W3C-validatie
          </Typography>
        </li>
        <li>
          <Typography variant="body1" sx={{ mb: 1 }}>
            Regelmatige toegankelijkheidsaudits
          </Typography>
        </li>
      </ul>

      <Typography variant="body1" sx={{ mb: 2 }}>
        Deze verklaring is op 08/11/2024 opgesteld.
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        De laatste herziening van de verklaring vond plaats op 08/11/2024.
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

export default AccessibilityStatement;
