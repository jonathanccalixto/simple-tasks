module.exports = {
    content: [
      './app/**/*.html.erb',
      './app/helpers/**/*.rb',
      './app/javascript/**/*.js',
      './app/components/**/*.rb',
      './app/components/**/*.html.erb',
      './node_modules/flowbite/**/*.js'
    ],
    plugins: [
      require('flowbite/plugin')
    ]
  }
