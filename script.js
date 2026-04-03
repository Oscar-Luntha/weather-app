const form = document.querySelector("form");
const cityAPIKEY = "10c85a0067b20535fdd26129ee2aaf89aba2259ad4264e55249b33e4cd82d9e9"; 

const getCountryCode = async (countryName) => {
    const response = await fetch("https://api.countrystatecity.in/v1/countries", {
        headers: { 'X-CSCAPI-KEY': cityAPIKEY }
    });
    
    if (!response.ok) return null;
    const countries = await response.json();
    const country = countries.find(c => 
        c.name.toLowerCase() === countryName.toLowerCase()
    );
    
    return country ? country.iso2 : null;
};

const getCitiesByCountry = async (countryCode) => {
    const response = await fetch(`https://api.countrystatecity.in/v1/countries/${countryCode}/cities`, {
        headers: { 'X-CSCAPI-KEY': cityAPIKEY }
    });

    if (response.ok) {
        const cities = await response.json();
        console.log(`Found ${cities.length} cities!`);
        return cities;
    }
    return [];
};


form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const locationInput = document.querySelector("#location").value.trim();
    
    console.log(`Searching for country: ${locationInput}...`);
    const code = await getCountryCode(locationInput);

    if (code) {
        console.log(`ISO Code for ${locationInput} is ${code}. Fetching cities...`);
        const cities = await getCitiesByCountry(code);
        console.log(cities);
    } else {
        console.error("Country not found. Please check the spelling.");
    }
});