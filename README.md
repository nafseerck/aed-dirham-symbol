# Dirham Symbol Package 🇦🇪

A comprehensive npm package providing the UAE Dirham (AED) currency symbol for web applications. Includes SVG, CSS, and JavaScript implementations for easy integration.

## Installation

```bash
npm install dirham-symbol
```

## Usage

### 1. CSS Implementation (Recommended)

Import the CSS file and use the class:

```html
<!DOCTYPE html>
<html>
<head>
    <link rel="stylesheet" href="node_modules/dirham-symbol/dirham.css">
</head>
<body>
    Cost <span class="dirham-symbol"></span>12345
</body>
</html>
```

Or import in your CSS:

```css
@import 'dirham-symbol/dirham.css';

.price::before {
    content: '';
    display: inline-block;
    background-image: url('dirham-symbol/dirham.svg');
    background-size: contain;
    background-repeat: no-repeat;
    width: 0.7em;
    height: 0.7em;
    margin-right: 0.1em;
}
```

### 2. JavaScript/React Implementation

```javascript
import { getDirhamSymbol, DirhamSymbol } from 'dirham-symbol';

// Get SVG as string
const svgString = getDirhamSymbol();
document.getElementById('price').innerHTML = `Cost ${svgString}12345`;

// React component
function Price({ amount }) {
    return (
        <div>
            Cost <DirhamSymbol /> {amount}
        </div>
    );
}
```

### 3. Direct SVG Usage

```html
<img src="node_modules/dirham-symbol/dirham.svg" alt="Dirham" style="height: 0.7em; width: auto;">
```

### 4. Vue.js Implementation

```vue
<template>
  <div>
    Cost <span v-html="dirhamSymbol"></span>{{ amount }}
  </div>
</template>

<script>
import { getDirhamSymbol } from 'dirham-symbol';

export default {
  data() {
    return {
      amount: 12345,
      dirhamSymbol: getDirhamSymbol()
    }
  }
}
</script>
```

### 5. Angular Implementation

```typescript
import { Component } from '@angular/core';
import { getDirhamSymbol } from 'dirham-symbol';

@Component({
  selector: 'app-price',
  template: `Cost <span [innerHTML]="dirhamSymbol"></span>{{ amount }}`
})
export class PriceComponent {
  amount = 12345;
  dirhamSymbol = getDirhamSymbol();
}
```

## Features

- ✅ Lightweight and fast
- ✅ Multiple implementation methods
- ✅ Framework agnostic
- ✅ TypeScript support
- ✅ Responsive design friendly
- ✅ High-quality SVG symbol
- ✅ CSS-only solution available
- ✅ No external dependencies

## API Reference

### `getDirhamSymbol()`
Returns the Dirham symbol as an SVG string.

**Returns:** `string` - SVG markup for the Dirham symbol

### `DirhamSymbol` (React Component)
A React component that renders the Dirham symbol.

**Props:** None

## Styling

The symbol can be styled like any other inline element:

```css
.dirham-symbol {
    color: #007bff;
    font-size: 1.2em;
    vertical-align: baseline;
}
```

## Browser Support

- ✅ Chrome (all versions)
- ✅ Firefox (all versions)
- ✅ Safari (all versions)
- ✅ Edge (all versions)
- ✅ Internet Explorer 11+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Changelog

### v1.0.0
- Initial release
- SVG, CSS, and JavaScript implementations
- TypeScript support
- Framework examples

## Support

If you find this package useful, please consider:
- ⭐ Starring the repository
- 🐛 Reporting bugs
- 💡 Suggesting new features
- 🤝 Contributing to the code

---

Made with ❤️ for the UAE developer community