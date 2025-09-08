# Artist Search App

A Flask web application for searching artists using the Artsy API.

## Setup

1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Create a `.env` file with your Artsy API credentials:
   ```
   CLIENT_ID=your_client_id
   CLIENT_SECRET=your_client_secret
   ```

3. Run the application:
   ```bash
   python main.py
   ```

4. Open your browser to `http://localhost:5000`

## Deployment

This app is configured for Google App Engine deployment:
```bash
gcloud app deploy
```

## API Endpoints

- `/api/artist-search/<artist_name>` - Search for artists
- `/api/artist-details/<artist_id>` - Get artist details