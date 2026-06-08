import React from 'react';
import { Container, Row, Col} from 'react-bootstrap';
import LoginPage from './LoginPage';

const EntryPage = () => {
  return (
    <Container fluid className="vh-100">
      <Row className="h-100">
        <Col md={3} className="entry-left d-flex align-items-center justify-content-center flex-column">
          <img className="logo-image" src="/mib_logo.png" alt="Bank Logo" style={{ width: '200px', marginBottom: '20px' }} />
          <h3 className='fw-bold text-gold-gradient'>MIB </h3>
        </Col>

        <Col md={9} className="bg-color d-flex flex-column align-items-center justify-content-center">
          <LoginPage/>
        </Col>
      </Row>
    </Container>
  );
};

export default EntryPage;