# Contact Form Service

This NestJS application provides a simple web interface for a contact form. Submissions are sent to a Kafka topic.

## Setup

1.  Ensure Docker and Docker Compose are installed.
2.  Navigate to the `nestjs-kafka-tutorial` directory.
3.  Run `docker-compose up --build` to start Kafka, Zookeeper, and all NestJS services, including this contact form.

## Usage

Once the services are running, access the contact form in your browser at `http://localhost:3003`.

Fill out the form and submit it. The data will be published to the `contact-submissions` Kafka topic.