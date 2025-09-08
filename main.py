import time
from flask import Flask
import requests
import os
from dotenv import load_dotenv

app = Flask(__name__)

authDetails = {}
clientID = os.getenv('CLIENT_ID')
clientSecret = os.getenv('CLIENT_SECRET')

def generate_key(clientID, clientSecret):
    response = requests.post("https://api.artsy.net/api/tokens/xapp_token", data={"client_id": clientID, "client_secret": clientSecret})
    data = response.json()
    authDetails["token"] = data["token"]
    authDetails["expires_at"] = data["expires_at"]
    return data

if (authDetails.get("token") is None or authDetails.get("expires_at") is None or authDetails.get("expires_at") >= time.time()):
    print('Generating new API key')
    response = generate_key(clientID, clientSecret)

@app.route("/api/artist-search/<string:artist_name>")
def artist_search(artist_name):
    response = requests.get(f"https://api.artsy.net/api/search?q={artist_name}&size=10", headers={"X-Xapp-Token": authDetails["token"]})
    data = response.json()
    results = data.get("_embedded", {}).get("results", [])
    return results

@app.route("/api/artist-details/<string:artist_id>")
def artist_details_search(artist_id):
    response = requests.get(f"https://api.artsy.net/api/artists/{artist_id}", headers={"X-Xapp-Token": authDetails["token"]})
    data = response.json()
    return data

if __name__ == "__main__":
    app.run(debug=True)


    