const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1NmMxMmU3ZDhlMjlhZDVkYjY0YjQwM2YyMjEwN2VjNCIsIm5iZiI6MTc2NDg2NzE4MS4yLCJzdWIiOiI2OTMxYmM2ZDgzNzA0YjY5MDQ3NWQ5OGYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.3yhIG6OUA-4rJabWtI4mURZd55uESf4K6R-uKIjVj3M'
  }
};

fetch('https://api.themoviedb.org/3/account/22527298/favorite/movies?language=en-US&page=1&sort_by=created_at.asc', options)
  .then(res => res.json())
  .then(res => console.log(res))
  .catch(err => console.error(err));