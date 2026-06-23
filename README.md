In this practice let's build a **React Blog Showcase** by applying the concepts
we have learned till now.

### Refer to images below:

<br/>
<div style="text-align: center;">
    <img src="https://res.cloudinary.com/dpvbaiyus/image/upload/v1720074435/reactblog_osmnua.gif" alt="cryptocurrency-output" style="max-width:70%;box-shadow:0 2.8px 2.2px rgba(0, 0, 0, 0.12)">
</div>
<br/>

#### Design Files

- [Extra Small (Size < 576px) and Small (Size >= 576px) - Success](https://res.cloudinary.com/dpvbaiyus/image/upload/v1720074447/reactpassedsmall_q5vbcm.png)

- [Medium (Size >= 768px), Large (Size >= 992px) and Extra Large (Size >= 1200px) - Success](https://res.cloudinary.com/dpvbaiyus/image/upload/v1720074448/reactpassed_mz3z9s.png)
- [Medium (Size >= 768px), Large (Size >= 992px) and Extra Large (Size >= 1200px) - Loading](https://res.cloudinary.com/dpvbaiyus/image/upload/v1720074983/reactblogfail_aukrop.png)

- [Medium (Size >= 768px), Large (Size >= 992px) and Extra Large (Size >= 1200px) - Failed](https://res.cloudinary.com/dpvbaiyus/image/upload/v1720074447/reactfailed_x6vyze.png)

### Project Set Up Instructions

- Download dependencies by running `npm install`
- Start up the app using `npm run dev`

### Project Completion Instructions

#### Add Functionality

The app must have the following functionalities

- When the page is opened,

  - _loader_ should be displayed
  - Make HTTP GET request to the following URL `https://apis.ccbp.in/blogs`
  - After fetching the data, the updated list of different Reactblogs should be
    displayed

- The fetched data contains a list of _Reactjsblogs_ objects.
- If the data is not fetched, then an error message should be displayed.
- Each reactjsblog object will have the following properties.

  |    Key     | Data Type |
  | :--------: | :-------: |
  |     id     |  String   |
  |   title    |  String   |
  | image_url  |  String   |
  | avatar_url |  String   |
  |   author   |  String   |
  |   topic    |  String   |

- The `BlogCard` component should receive the following keys in _blog_ prop.

  |    Key     | Data Type |
  | :--------: | :-------: |
  |     id     |  String   |
  |   title    |  String   |
  | image_url  |  String   |
  | avatar_url |  String   |
  |   author   |  String   |
  |   topic    |  String   |

- The blog items is passed to the `BlogCard` component as a _blog_ prop in the
  form of an object.

- The value of the key blog.id should be used as a key to the `BlogCard`.

- Your task is to complete the implementation of
  - `src/components/BlogCard/index.jsx`
  - `src/components/BlogCard/index.css`
  - `src/components/BlogShowcase/index.jsx`
  - `src/components/BlogShowcase/index.css`
  - `src/components/Loader/index.css`
  - `src/components/Loader/index.jsx`
  - `src/main.jsx`
  - `src/actions/blogActions.js`
  - `src/reducers/blogReducer.js`
  - `src/App.jsx`

#### Quick Tip

- To show the animated loader, we need to import the loader component as
  - `import {Rings} from 'react-loader-spinner'`
- In order to form the given animated loader, use **#3E2723** for `color`
  attribute of `Rings` component

  ```
  <Rings color="#3E2723" height={90} width={90} />
  ```

> #### Important Note
>
> **The following HTML attributes are required for the HTML for the tests to
> pass**
>
> - The value of the key `title` from the API response should be used as `alt`
>   attribute value to each blog.image_url.<br/>
>
>   ```
>   <img src={blog.image_url} alt={blog.title}  />
>   ```
>
> - The value of the key `author` from the API response should be used as `alt`
>   attribute value to each blog.image_url.<br/>
>
>   ```
>    <img src={blog.avatar_url} alt={blog.title}  />
>   ```
>
> - Wrap the Loader component with an HTML container element and add the
>   `testid` attribute value as `loader` to it as shown below

> ```
>     <div data-testid="loader">
>      <Rings color="#3E2723" height={90} width={90} />
>     </div>
> ```

### Resources

#### Data Fetch URLs

- `https://apis.ccbp.in/blogs`

#### Colors

<div style="background-color: #333333; width: 150px; padding: 10px; color: white">Hex: #333333</div>
<div style="background-color:#777777; width: 150px; padding: 10px; color: white">Hex: #777777</div>
<div style="background-color: #999999; width: 150px; padding: 10px; color: white">Hex: #999999</div>
<div style="background-color: #ffffff; width: 150px; padding: 10px; color: black">Hex: #ffffff</div>
<div style="background-color: #dddddd; width: 150px; padding: 10px; color: black">Hex: #dddddd</div>
<div style="background-color: #555555; width: 150px; padding: 10px; color: black">Hex: #555555</div>

#### Font-families

- Roboto

> ### _Things to Keep in Mind_
>
> - All components you implement should go in the `src/components` directory.
> - Don't change the component folder names as those are the files being
>   imported into the tests.
> - **Do not remove the pre-filled code**
> - Want to quickly review some of the concepts you’ve been learning? Take a
>   look at the Cheat Sheets.
