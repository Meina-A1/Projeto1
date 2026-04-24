import React, { useContext } from 'react';
import { Row, Col, Spinner, Alert } from 'react-bootstrap';
import { NekoContext } from '../contexts/NekoContext';
import ImageCard from './ImageCard';

const Gallery = () => {
    const { results, loading } = useContext(NekoContext);

    if (loading) {
        return (
            <div className="d-flex justify-content-center my-5">
                <Spinner animation="border" role="status" variant="primary">
                    <span className="visually-hidden">Carregando...</span>
                </Spinner>
            </div>
        );
    }

    if (!results || results.length === 0) {
        return (
            <Alert variant="info" className="text-center">
                Faça uma busca para visualizar os resultados da NekosBest.
            </Alert>
        );
    }

    return (
        <Row xs={1} md={2} lg={3} className="g-4">
            {results.map((item, index) => (
                <Col key={index}>
                    <ImageCard item={item} />
                </Col>
            ))}
        </Row>
    );
};

export default Gallery;