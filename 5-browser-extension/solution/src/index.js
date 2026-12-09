// form fields
const form = document.querySelector('.form-data');
const region = document.querySelector('.region-name');

// results
const errors = document.querySelector('.errors');
const loading = document.querySelector('.loading');
const results = document.querySelector('.result-container');
const usage = document.querySelector('.carbon-usage');
const fossilfuel = document.querySelector('.fossil-fuel');
const myregion = document.querySelector('.my-region');
const clearBtn = document.querySelector('.clear-btn');

const calculateColor = async (value) => {
	let co2Scale = [0, 150, 600, 750, 800];
	let colors = ['#2AA364', '#F5EB4D', '#9E4229', '#381D02', '#381D02'];

	let closestNum = co2Scale.sort((a, b) => {
		return Math.abs(a - value) - Math.abs(b - value);
	})[0];
	//console.log(value + ' is closest to ' + closestNum);
	let num = (element) => element > closestNum;
	let scaleIndex = co2Scale.findIndex(num);

	let closestColor = colors[scaleIndex];
	//console.log(scaleIndex, closestColor);

	chrome.runtime.sendMessage({ action: 'updateIcon', value: { color: closestColor } });
};

// call the Carbon Intensity API (free, no API key needed)
const displayCarbonUsage = async (regionName) => {
	try {
		const response = await fetch(
			`https://api.carbonintensity.org.uk/regional/postcode/${encodeURIComponent(regionName)}`,
			{ headers: { Accept: 'application/json' } }
		);

		if (!response.ok) {
			throw new Error(`API request failed: ${response.status}`);
		}

		const data = await response.json();
		const regionData = data.data?.[0];
		const reading = regionData?.data?.[0];

		// ✅ Validate required data before using
		if (reading?.intensity?.forecast == null || !Array.isArray(reading.generationmix)) {
			throw new Error('Missing carbon intensity or generation mix data');
		}

		const carbonIntensity = reading.intensity.forecast;
		const fossilFuelPercentage = reading.generationmix
			.filter((source) => source.fuel === 'gas' || source.fuel === 'coal')
			.reduce((total, source) => total + source.perc, 0);

		calculateColor(carbonIntensity);

		loading.style.display = 'none';
		form.style.display = 'none';
		myregion.textContent = `${regionData.shortname} (${regionName})`;
		usage.textContent = `${carbonIntensity} grams (grams CO₂ emitted per kilowatt hour)`;
		fossilfuel.textContent = `${fossilFuelPercentage.toFixed(2)}% (percentage of electricity made from gas and coal)`;
		results.style.display = 'block';
	} catch (error) {
		console.warn('Data fetch failed:', error.message);
		loading.style.display = 'none';
		results.style.display = 'none';
		errors.textContent = 'Sorry, we couldn\'t fetch data for that area. Please check the postcode area, for example SW1A.';
	}
};

// set up the user's postcode area
const setUpUser = async (regionName) => {
	localStorage.setItem('regionName', regionName);
	loading.style.display = 'block';
	errors.textContent = '';
	clearBtn.style.display = 'block';
	//make initial call
	displayCarbonUsage(regionName);
};

// handle form submission
const handleSubmit = async (e) => {
	e.preventDefault();
	// tidy the input: " sw1a " becomes "SW1A"
	const postcodeArea = region.value.trim().toUpperCase();
	setUpUser(postcodeArea);
};

//initial checks
const init = async () => {
	//if anything is in localStorage, pick it up
	const storedRegion = localStorage.getItem('regionName');

	//set icon to be generic green
	chrome.runtime.sendMessage({
		action: 'updateIcon',
		value: {
			color: 'green',
		},
	});

	if (storedRegion === null) {
		//if we don't have a region, show the form
		form.style.display = 'block';
		results.style.display = 'none';
		loading.style.display = 'none';
		clearBtn.style.display = 'none';
		errors.textContent = '';
	} else {
		//if we have a saved region in localStorage, show results when they load
		results.style.display = 'none';
		form.style.display = 'none';
		displayCarbonUsage(storedRegion);
		clearBtn.style.display = 'block';
	}
};

const reset = async (e) => {
	e.preventDefault();
	//clear local storage for region only
	localStorage.removeItem('regionName');
	init();
};

form.addEventListener('submit', (e) => handleSubmit(e));
clearBtn.addEventListener('click', (e) => reset(e));

//start app
init();
