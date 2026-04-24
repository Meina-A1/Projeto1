import React from 'react';
import { Container } from 'react-bootstrap';
import { NekoProvider } from '../contexts/NekoContext';
import SearchForm from './SearchForm';
import Gallery from './Gallery';

function App() {
  return (
    <NekoProvider>
      <Container className="py-5">
        <h1 className="text-center mb-4">NekosBest Viewer SPA</h1>
        <p className="text-center text-muted mb-5">
          Projeto 1 - Programação Web Fullstack | UTFPR
        </p>
        <SearchForm />
        <Gallery />
      </Container>
    </NekoProvider>
  );
}

export default App;