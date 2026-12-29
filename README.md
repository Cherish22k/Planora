# Planora
Planora is a cloud-based student planner for managing assignments, deadlines, study sessions, and daily tasks through an intuitive dashboard.# Planora

A cloud student planner: assignments, exams, calendar, timetable, attendance, marks,
focus timer, auto study planning ("Bloom Plan"), a study garden, analytics and daily email reminders.

**Live demo:** add your CloudFront URL here
**Screenshot:** add one here

## Architecture

    React (Vite) -> S3 + CloudFront
                 -> API Gateway (HTTP API, Cognito JWT) -> Lambda (Node.js 24) -> DynamoDB
    EventBridge Scheduler (daily) -> Lambda -> Amazon SES

## Run locally (demo mode, no AWS needed)

    cd frontend
    npm install
    npm run dev

## Test

    npm test

## Deploy

    sam build
    sam deploy --guided --stack-name planora
    npm run deploy:web

## Measured results

| Metric | Result |
| --- | --- |
| API response time (p95) | fill in |
| Error rate at 100 virtual users | fill in |
| Monthly cost | fill in |

