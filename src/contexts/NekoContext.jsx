import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const NekoContext = createContext();

export const NekoProvider = ({ children }) => {
    const [results, setResults] = useState([]);
    const [categories, setCategories] = useState({ images: [], gifs: [] });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Função para buscar os endpoints disponíveis e mapear as categorias
    const fetchEndpoints = async () => {
        try {
            const response = await axios.get('https://nekos.best/api/v2/endpoints');
            const data = response.data;
            
            const imgs = [];
            const gifs = [];

            // Separa as categorias por formato conforme a documentação 
            Object.keys(data).forEach(key => {
                if (data[key].format === 'png') {
                    imgs.push(key);
                } else if (data[key].format === 'gif') {
                    gifs.push(key);
                }
            });

            setCategories({ images: imgs.sort(), gifs: gifs.sort() });
        } catch (err) {
            console.error("Erro ao carregar categorias:", err);
            setError("Não foi possível carregar as categorias da API.");
        }
    };

    // Carrega os endpoints assim que o Provider é montado
    useEffect(() => {
        fetchEndpoints();
    }, []);

    const searchNekos = async (category, amount) => {
        setLoading(true);
        setError(null);
        try {
            // Rota dinâmica baseada na categoria selecionada [cite: 71, 72]
            const response = await axios.get(`https://nekos.best/api/v2/${category}`, {
                params: { amount: amount || 5 }
            });

            if (response.data.results) {
                setResults(response.data.results);
            }
        } catch (err) {
            setResults([]);
            setError("Erro ao buscar dados. Tente novamente mais tarde.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <NekoContext.Provider value={{ results, categories, loading, error, searchNekos }}>
            {children}
        </NekoContext.Provider>
    );
};