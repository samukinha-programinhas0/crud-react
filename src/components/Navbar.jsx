import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";

export default function AppNavbar(){
    return(
        <Navbar bg="dark" variant="dark" expand="lg">
            <Container>
                <Navbar.Brand>📦 CRUD Produtos </Navbar.Brand>
            </Container>
        </Navbar>
    );
}