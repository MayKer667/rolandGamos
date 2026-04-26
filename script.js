document.addEventListener('DOMContentLoaded', async() => {

    const CLIENT_ID     = 'dc9e2295b50d4fc693fd52e64ce951be';
    const CLIENT_SECRET = '7d4482a208a244fe8ccae9588ff6269a';

    async function getToken() {
        const credentials = btoa(`${CLIENT_ID}:${CLIENT_SECRET}`);

        const res = await fetch('https://accounts.spotify.com/api/token', {
            method: 'POST',
            headers: {
                'Authorization': `Basic ${credentials}`,
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: 'grant_type=client_credentials',
        });

        const data = await res.json();
        return data.access_token; // valable 3600 secondes
    }

    const token = await getToken();
    console.log(token);

    function getArtistFeat(artist){


    }
});