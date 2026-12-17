# plant-catalog-api

## Purpose
The REST API that serves the plant catalogue.

## Requirements

### Requirement: List the catalogue
The API SHALL answer `GET /api/plants` with every plant and its id, name, species, light, watering and price.

#### Scenario: Listing
- **WHEN** a client asks for `/api/plants`
- **THEN** it receives status 200 and the list of plants

### Requirement: One plant
The API SHALL answer `GET /api/plants/:id` with that plant, and 404 when it does not exist.

#### Scenario: Unknown plant
- **WHEN** a client asks for `/api/plants/nope`
- **THEN** it receives status 404
