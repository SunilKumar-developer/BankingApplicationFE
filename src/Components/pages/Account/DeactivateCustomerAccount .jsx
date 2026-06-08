import React from "react";
import { Alert, Button, Card, Col, Container, Form, Row } from "react-bootstrap";
import NavBar from "../../Common/NavBar";
import { useState } from "react";
import axiosInstance from "../../../utils/axiosInstance";

const DeactivateCustomerAccount = () =>{

    const[customerId,setCustomerId] = useState('')
    const[error,setError] = useState('')
    const[message,setMessage] = useState('')

    const handleDeactive = async () =>{
        setMessage('');
        setError('');

        if(!customerId.trim()){
            setError('Please Enter a valid customer Id');
            return;
        }
        try{
            const response = await axiosInstance.put(`/accounts/deactivateAccByCustId/${customerId}`);
            setMessage(response.data.message || 'Account Deactivate successfully');
            setCustomerId('');
        }catch(err){
            const errMessage = err.response?.data?.message || 'Failed to Deactivate Account';
            setError(errMessage);
        }
    };

    return(
        <>
        <NavBar/>
        <div className="bg-color">

        <Container className="my-5">
            <Row className="justify-content-center">
                <Col md={8}>
                <Card className="p-4 shadow">
                    <h4 className="text-center mb-4 text-danger fw-bold">🛑 DEACTIVATE ACCOUNT</h4>

                    <Form.Group className="mb-3">
                        <Form.Label><strong>CUSTOMER ID</strong></Form.Label>
                        <Form.Control
                        type="text"
                        placeholder="Enter The Customer Id"
                        value={customerId}
                        onChange={(e) => setCustomerId(e.target.value)}
                        />
                    </Form.Group>
                    

                    <div className="d-grid mb-2">
                        <Button variant="danger" onClick={handleDeactive}>
                            Deactivate
                        </Button>
                    </div>
                    {message && <Alert variant="success" className="mt-3">{message}</Alert>}
                    {error && <Alert variant="danger" className="mt-3">{error}</Alert>}
                </Card>
                </Col>
            </Row>
        </Container>
        </div>
        </>
    );
};
export default DeactivateCustomerAccount;