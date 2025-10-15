const app = angular.module("blogApp", []);

// Controller for user view
app.controller("BlogController", function ($scope, $http) {
  $http.get("/api/blogs").then((res) => {
    $scope.blogs = res.data;
  });
});

// Controller for admin add blog
app.controller("AdminController", function ($scope, $http) {
  $scope.newBlog = {};

  $scope.addBlog = function () {
    $http.post("/api/blogs", $scope.newBlog)
      .then(() => {
        $scope.message = "✅ Blog added successfully!";
        $scope.newBlog = {};
      })
      .catch(() => {
        $scope.message = "❌ Error adding blog.";
      });
  };
});
