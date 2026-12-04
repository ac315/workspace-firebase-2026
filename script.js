// Import Firebase functions
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";

import {
    getFirestore,
    collection,
    query,
    orderBy,
    limit,
    getDocs,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";


// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCymrU_504A46XbtRB04D811xOnfblXtCg",
    authDomain: "test2026-e1afe.firebaseapp.com",
    projectId: "test2026-e1afe",
    storageBucket: "test2026-e1afe.firebasestorage.app",
    messagingSenderId: "444257901598",
    appId: "1:444257901598:web:6115b178f2487efe4a620f",
    measurementId: "G-QKNX4W7JRF"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);


// Connect to the Foodrating collection
const ratingCollection = collection(db, 'Foodrating');


// Get the three highest-rated items
async function getTopitems() {

    const q = query(
        ratingCollection,
        orderBy('average', 'desc'),
        limit(3)
    );

    const snapshot = await getDocs(q);

    const topItems = document.getElementById('top-rated-items');

    topItems.innerHTML = "";

    snapshot.forEach((doc) => {

        const data = doc.data();

        let itemName = doc.id;

        if (doc.id === 'latte-rating') {
            itemName = 'Latte';
        }
        else if (doc.id === 'matcha-rating') {
            itemName = 'Matcha Latte';
        }
        else if (doc.id === 'cookie-rating') {
            itemName = 'Chocolate Chip Cookie';
        }
        else if (doc.id === 'bagel-rating') {
            itemName = 'Bagel Sandwich';
        }

        const item = document.createElement('p');

        item.textContent = itemName + " - " +
            Number(data.average).toFixed(1) + " stars";

        topItems.appendChild(item);

        console.log(`Item: ${doc.id}, Average Rating: ${data.average}`);

    });
}


// Call the function
getTopitems();


// Update the Latte rating in real time
const imgE = document.getElementById('latterimageRating');
const ratingE = document.getElementById('latterRating');

onSnapshot(ratingCollection, (snapshot) => {

    snapshot.forEach((doc) => {

        if (doc.id === 'latte-rating') {

            const data = doc.data();
            const aver = data.average;

            ratingE.textContent = "Current rating: " + aver + " stars";

            if (aver >= 4.5) {
                imgE.setAttribute('src', "img/star_rating_01_raised_5_stars.png");
            }
            else if (aver >= 3.5) {
                imgE.setAttribute('src', "img/star_rating_02_raised_4_stars.png");
            }
            else if (aver >= 2.5) {
                imgE.setAttribute('src', "img/star_rating_03_raised_3_stars.png");
            }
            else if (aver >= 1.5) {
                imgE.setAttribute('src', "img/star_rating_04_raised_2_stars.png");
            }
            else {
                imgE.setAttribute('src', "img/star_rating_05_raised_1_star.png");
            }
        }

    });

});