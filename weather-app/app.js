const yargs = require("yargs");
const chalk = require("chalk");

// Simulated weather data
const weatherData = {
  "New York": {
    temperature: "22°C",
    condition: "Sunny",
  },
  London: {
    temperature: "16°C",
    condition: "Cloudy",
  },
  Tokyo: {
    temperature: "28°C",
    condition: "Rainy",
  },
  Paris: {
    temperature: "20°C",
    condition: "Partly Cloudy",
  },
};

const argv = yargs
  .option("city", {
    alias: "c",
    describe: "City name",
    type: "string",
    demandOption: true,
  })
  .help()
  .argv;

const city = argv.city;

if (weatherData[city]) {
  console.log(chalk.blue.bold("\nWeather Report"));
  console.log(chalk.green("City: ") + chalk.yellow.bold(city));
  console.log(
    chalk.green("Temperature: ") + weatherData[city].temperature
  );
  console.log(
    chalk.green("Condition: ") + weatherData[city].condition
  );
} else {
  console.log(chalk.red.bold(`No weather data found for "${city}".`));
}