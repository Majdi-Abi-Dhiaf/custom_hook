# coding-project-ibm costom hook 

In this lab, I created a React component named FetchData that is responsible for rendering fetched data onto the user interface. It uses a custom hook called useFetch to retrieve data from an API endpoint specified by a URL.

I also created a custom React hook named useFetch, which encapsulates the logic for fetching data from a given URL. This hook uses useState and useEffect to manage the data-fetching process, ensuring that the data is retrieved asynchronously and stored in the component’s state.

I learned how to use the map() method to iterate over the fetched data array and render each item onto the UI using JSX. Each item displays various attributes, such as name, importance, benefits, and the best time to intake, within styled list elements.

By separating the data-fetching logic into a custom hook (useFetch), I adopted a modular and reusable approach. This approach allows components across the application to fetch data from different API endpoints by simply passing the desired URL to the useFetch hook, improving code efficiency and maintainability.