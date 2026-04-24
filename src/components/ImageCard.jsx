import React from 'react';
import { Card, Badge } from 'react-bootstrap';

const ImageCard = ({ item }) => {
    // A API retorna atributos diferentes dependendo do "type" da busca
    // Imagens tem "artist_name", GIFs tem "anime_name"
    const authorOrAnime = item.artist_name || item.anime_name || "Desconhecido";
    
    return (
        <Card className="h-100 shadow-sm">
            <Card.Img 
                variant="top" 
                src={item.url} 
                alt="NekosBest Mídia" 
                style={{ height: '250px', objectFit: 'cover' }}
            />
            <Card.Body className="d-flex flex-column">
                <Card.Title className="fs-5 text-truncate">
                    {authorOrAnime}
                </Card.Title>
                <Card.Text className="text-muted small mb-3">
                    Resolução: {item.dimensions?.width}x{item.dimensions?.height} px
                </Card.Text>
                
                <div className="mt-auto">
                    {item.artist_name ? (
                        <Badge bg="success" className="mb-2">Imagem Artística</Badge>
                    ) : (
                        <Badge bg="info" className="mb-2">Animação / GIF</Badge>
                    )}
                    
                    {item.source_url && (
                        <a 
                            href={item.source_url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="btn btn-outline-secondary btn-sm w-100 mt-2"
                        >
                            Ver Fonte Original
                        </a>
                    )}
                </div>
            </Card.Body>
        </Card>
    );
};

export default ImageCard;