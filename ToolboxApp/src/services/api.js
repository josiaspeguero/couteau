
export const predictGender = async (name) => {
  try {
    const response = await fetch(`https://api.genderize.io/?name=${name}`);
    return await response.json();
  } catch (error) {
    console.error('Error fetching gender:', error);
    return null;
  }
};

export const predictAge = async (name) => {
  try {
    const response = await fetch(`https://api.agify.io/?name=${name}`);
    return await response.json();
  } catch (error) {
    console.error('Error fetching age:', error);
    return null;
  }
};

export const getUniversities = async (country) => {
  try {
    const response = await fetch(`http://universities.hipolabs.com/search?country=${country}`);
    return await response.json();
  } catch (error) {
    console.error('Error fetching universities:', error);
    return [];
  }
};

export const getWeather = async () => {
    try {
        const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=18.4861&longitude=-69.9312&current_weather=true');
        return await response.json();
    } catch (error) {
        console.error('Error fetching weather:', error);
        return null;
    }
}

export const getPokemon = async (name) => {
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`);
        if (!response.ok) return null;
        return await response.json();
    } catch (error) {
        console.error('Error fetching pokemon:', error);
        return null;
    }
}

export const getNews = async () => {
    try {
        const response = await fetch('https://techcrunch.com/wp-json/wp/v2/posts?per_page=3');
        return await response.json();
    } catch (error) {
        console.error('Error fetching news:', error);
        return [];
    }
}
