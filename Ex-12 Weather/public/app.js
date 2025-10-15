var app = angular.module("weatherApp", []);

app.controller("WeatherCtrl", function($scope, $http) {
  $scope.getWeather = function() {
    if (!$scope.city) {
      $scope.error = "Please enter a city name!";
      $scope.weather = null;
      return;
    }

    $http.get("/api/weather/" + $scope.city)
      .then(function(response) {
        $scope.weather = response.data;
        $scope.error = null;
      })
      .catch(function(error) {
        $scope.error = error.data.message || "Error fetching weather data.";
        $scope.weather = null;
      });
  };
});
