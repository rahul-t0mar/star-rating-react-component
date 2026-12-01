# Awesome Star Rating ⭐

A simple and customizable React star rating component.  
You can use it for rating movies, products, reviews, or anything that needs a star rating UI.

## Link of the page
https://www.npmjs.com/package/awesome-star-rating

## Installation

Install using npm:

```bash
npm install awesome-star-rating
```

## Usage

Import the component:

```jsx
import StarRating from "awesome-star-rating";

function App() {
  return (
    <StarRating />
  );
}

export default App;
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `maxRating` | number | `5` | Total number of stars |
| `defaultRating` | number | `0` | Initial selected rating |
| `size` | number | `48` | Star size in pixels |
| `color` | string | `#fcc419` | Star color |
| `className` | string | `""` | Custom CSS class |
| `messages` | array | `[]` | Custom messages for each rating |
| `onSetRating` | function | - | Callback when user selects a rating |

## Example

```jsx
import StarRating from "awesome-star-rating";

function App() {

  function handleRating(rating) {
    console.log("Selected rating:", rating);
  }

  return (
    <StarRating
      maxRating={5}
      defaultRating={3}
      size={40}
      color="gold"
      onSetRating={handleRating}
    />
  );
}

export default App;
```

## Custom Messages Example

```jsx
<StarRating
  maxRating={5}
  messages={[
    "Terrible",
    "Bad",
    "Okay",
    "Good",
    "Excellent"
  ]}
/>
```

Selecting stars will display:

```
⭐ → Terrible
⭐⭐ → Bad
⭐⭐⭐ → Okay
⭐⭐⭐⭐ → Good
⭐⭐⭐⭐⭐ → Excellent
```

## Features

- ⭐ Custom number of stars
- 🎨 Custom colors
- 📏 Adjustable size
- 🖱 Hover preview
- ⚡ React state based rating
- 💬 Custom rating messages

## Requirements

- React 18+
- React DOM 18+

## License

ISC © Rahul Tomar
