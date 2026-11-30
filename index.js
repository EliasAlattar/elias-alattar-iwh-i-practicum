require('dotenv').config();

const express = require('express');
const axios = require('axios');
const app = express();

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const PRIVATE_APP_ACCESS = process.env.PRIVATE_APP_ACCESS_TOKEN;
const OBJECT_TYPE_ID = '2-257471436';

const headers = {
    Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
    'Content-Type': 'application/json'
};

// Route 1: Display all Pet records on the homepage
app.get('/', async (req, res) => {
    const petsUrl =
        `https://api.hubapi.com/crm/v3/objects/${OBJECT_TYPE_ID}` +
        '?limit=100&properties=name,species,breed';

    try {
        const response = await axios.get(petsUrl, { headers });
        const pets = response.data.results;

        res.render('homepage', {
            title: 'Pets | Integrating With HubSpot I Practicum',
            pets
        });
    } catch (error) {
        console.error(error.response?.data || error.message);
        res.status(500).send('Unable to retrieve Pet records.');
    }
});

// Route 2: Display the form for creating a Pet record
app.get('/update-cobj', (req, res) => {
    res.render('updates', {
        title: 'Update Custom Object Form | Integrating With HubSpot I Practicum'
    });
});

// Route 3: Create a new Pet record
app.post('/update-cobj', async (req, res) => {
    const newPet = {
        properties: {
            name: req.body.name,
            species: req.body.species,
            breed: req.body.breed
        }
    };

    const createPetUrl =
        `https://api.hubapi.com/crm/v3/objects/${OBJECT_TYPE_ID}`;

    try {
        await axios.post(createPetUrl, newPet, { headers });
        res.redirect('/');
    } catch (error) {
        console.error(error.response?.data || error.message);
        res.status(500).send('Unable to create the Pet record.');
    }
});

app.listen(3000, () => {
    console.log('Listening on http://localhost:3000');
});