import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Form, InputGroup, Button } from 'react-bootstrap';

const FormRicerca = () => {
  const [testo, setTesto] = useState('');
  const navigate = useNavigate();
  const testoPulito = testo.trim();

  /* invio del form: porta su /search con il testo nell'url */
  const gestisciInvio = (e) => {
    e.preventDefault();
    if (testoPulito.length < 3) return;
    navigate(`/search?q=${encodeURIComponent(testoPulito)}`);
  };

  return (
    <Form onSubmit={gestisciInvio}>
      <InputGroup size="sm">
        <Form.Control
          type="search"
          placeholder="Cerca (min. 3 caratteri)"
          value={testo}
          onChange={(e) => setTesto(e.target.value)}
          aria-label="Cerca un brano"
        />
        <Button type="submit" variant="outline-secondary" disabled={testoPulito.length < 3}>
          GO
        </Button>
      </InputGroup>
    </Form>
  );
};

export default FormRicerca;