# NestJS Kafka Tutorial

This repository contains a simple demonstration of using Kafka with NestJS. It includes a producer service and a consumer service.

## Services

*   **Producer Service**: A NestJS application that produces messages to a Kafka topic.
*   **Consumer Service**: A NestJS application that consumes messages from a Kafka topic.
*   **Contact Form Service**: A NestJS application that serves a simple contact form. Submissions are published to a Kafka topic.

## Setup

1.  **Prerequisites**:
    *   Docker and Docker Compose installed.
    *   Node.js and npm (if you want to run services locally without Docker).

2.  **Clone the repository**:
    ```bash
    git clone https://github.com/angelocorreia27/demo-kafka.git
    cd demo-kafka/nestjs-kafka-tutorial
    ```

3.  **Start Kafka and Zookeeper**:
    The `docker-compose.yml` file includes configurations for Kafka, Zookeeper, and Kafka UI.
    ```bash
    docker-compose up -d
    ```
    This will start:
    *   `zookeeper` on port `2181`
    *   `kafka` on port `9092` (internal) and `9094` (external)
    *   `kafka-ui` on port `8080` (access at `http://localhost:8080`)

4.  **Build and Run NestJS Services**:
    To build and run all NestJS services (producer, consumer, contact-form) using Docker Compose:
    ```bash
    docker-compose up --build
    ```
    This will build the Docker images for each service and start them.

## Usage

*   **Producer Service**: Accessible at `http://localhost:3001`. You can send POST requests to `/produce` to send messages to Kafka.
*   **Consumer Service**: Accessible at `http://localhost:3002`. It will log messages consumed from Kafka.
*   **Contact Form Service**: Accessible at `http://localhost:3003`. Fill out the form to send submissions to the `contact-submissions` Kafka topic.
*   **Kafka UI**: Access at `http://localhost:8080` to monitor Kafka topics and messages.

## Development (Local)

If you want to run services locally without Docker (after Kafka/Zookeeper are up via Docker Compose):

1.  **Install dependencies** for each service:
    ```bash
    cd producer && npm install && cd ..
    cd consumer && npm install && cd ..
    cd contact-form && npm install && cd ..
    ```

2.  **Run services**:
    ```bash
    # In separate terminals
    cd producer && npm run start:dev
    cd consumer && npm run start:dev
    cd contact-form && npm run start:dev
    ```
    Ensure `KAFKA_BROKER` environment variable is set to `localhost:9094` for local runs, or `kafka:9092` if running within the docker-compose network. For local development, it's usually `localhost:9094`. The Dockerfile uses `kafka:9092` which is correct for inter-container communication.

## Kafka Topics

*   `my-topic`: Used by the producer and consumer services.
*   `contact-submissions`: Used by the contact form service.