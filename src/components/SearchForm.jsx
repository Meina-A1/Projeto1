import React, { useContext, useRef, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Form, Button, Alert, Row, Col, Card } from 'react-bootstrap';
import { NekoContext } from '../contexts/NekoContext';

const SearchForm = () => {
    const { searchNekos, categories, error: apiError } = useContext(NekoContext);
    const { register, handleSubmit, watch, formState: { errors } } = useForm({
        defaultValues: { mediaType: 'images', amount: 5 }
    });
    
    const inputRef = useRef(null);
    const selectedMediaType = watch("mediaType"); // Observa a mudança entre Imagens e GIFs

    useEffect(() => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    }, []);

    const onSubmit = (data) => {
        searchNekos(data.category, data.amount);
    };

    return (
        <Card className="mb-4 shadow-sm border-0 bg-light">
            <Card.Body>
                <Form onSubmit={handleSubmit(onSubmit)}>
                    <Row className="align-items-end">
                        {/* Seleção do Tipo (Imagens ou GIFs) */}
                        <Col md={3} className="mb-3">
                            <Form.Group controlId="mediaType">
                                <Form.Label className="fw-bold">1. Tipo de Mídia</Form.Label>
                                <Form.Select 
                                    {...register('mediaType')}
                                    ref={(e) => {
                                        register('mediaType').ref(e);
                                        inputRef.current = e; // Mantém o foco inicial aqui
                                    }}
                                >
                                    <option value="images">Imagens (Estáticas)</option>
                                    <option value="gifs">GIFs (Animados)</option>
                                </Form.Select>
                            </Form.Group>
                        </Col>

                        {/* Seleção da Categoria Dinâmica */}
                        <Col md={4} className="mb-3">
                            <Form.Group controlId="category">
                                <Form.Label className="fw-bold">2. Categoria Suportada</Form.Label>
                                <Form.Select 
                                    {...register('category', { required: "Escolha uma categoria" })}
                                    isInvalid={!!errors.category}
                                >
                                    <option value="">Selecione uma categoria...</option>
                                    {selectedMediaType === 'images' 
                                        ? categories.images.map(c => <option key={c} value={c}>{c}</option>)
                                        : categories.gifs.map(c => <option key={c} value={c}>{c}</option>)
                                    }
                                </Form.Select>
                                <Form.Control.Feedback type="invalid">
                                    {errors.category?.message}
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>

                        {/* Quantidade */}
                        <Col md={2} className="mb-3">
                            <Form.Group controlId="amount">
                                <Form.Label className="fw-bold">3. Quantidade</Form.Label>
                                <Form.Control 
                                    type="number" 
                                    {...register('amount', { min: 1, max: 20 })}
                                />
                            </Form.Group>
                        </Col>

                        {/* Botão de Busca */}
                        <Col md={3} className="mb-3">
                            <Button variant="primary" type="submit" className="w-100 fw-bold">
                                Gerar Aleatórios
                            </Button>
                        </Col>
                    </Row>
                </Form>

                {apiError && (
                    <Alert variant="danger" className="mt-3">
                        {apiError}
                    </Alert>
                )}
            </Card.Body>
        </Card>
    );
};

export default SearchForm;