export async function getSomeJoke() {
    const geekJokeUrl = `https://geek-jokes.sameerkumar.website/api?format=json`;
    const geekJokeResponse = await fetch(geekJokeUrl);
    const geekJokeData = await geekJokeResponse.json();
    return geekJokeData;
}


