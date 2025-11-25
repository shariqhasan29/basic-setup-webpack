// For CSS Modules (.module.scss / .module.css)
declare module '*.module.scss' {
  const classes: { [key: string]: string };
  export default classes;
}

// For normal global SCSS files
declare module '*.scss';
