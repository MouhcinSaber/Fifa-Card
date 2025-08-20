import React from 'react';
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import Image from 'react-bootstrap/Image';

export default function Player({ NAME, AGE, NAT, TEAM, NUM, IMG }) {
    return (
        <div className="d-flex flex-column align-items-center my-3">
            <Card style={{ width: '18rem' }} className="d-flex flex-column align-items-center p-3">
                <Card.Header className="text-center">FIFA PLAYER</Card.Header>

                {/* Image centrée en haut */}
                <Image
                    src={IMG}
                    alt={NAME}
                    roundedCircle
                    style={{ width: "200px", height: "200px", objectFit: "cover" }}
                    className="my-3"
                />

                {/* Infos en colonne */}
                <ListGroup variant="flush" className="w-100 text-center">
                    <ListGroup.Item><strong>{NAME}</strong></ListGroup.Item>
                    <ListGroup.Item>Age: {AGE}</ListGroup.Item>
                    <ListGroup.Item>Nationality: {NAT}</ListGroup.Item>
                    <ListGroup.Item>Team: {TEAM}</ListGroup.Item>
                    <ListGroup.Item>Jersey #: {NUM}</ListGroup.Item>
                </ListGroup>
            </Card>
        </div>
    );
}
