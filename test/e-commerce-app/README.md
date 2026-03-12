# E-Commerce Mini App

Hey there! Welcome to my small, functional e-commerce application. I built this app using React Native (with Expo) and TypeScript to practice and demonstrate cross-platform mobile development.

## Why I Chose This Framework

I opted for **React Native (via Expo)** for a few key reasons:
1. **Speed**: It allowed me to get up and running quickly without wrestling with complicated native iOS or Android dependencies.
2. **Cross-Platform**: I can run my code seamlessly on iOS, Android, and Web browsers, all from this single codebase.
3. **Simplicity**: By using standard React paradigms along with the Context API, I was able to manage state straightforwardly without the heavy overhead of tools like Redux.

## How You Can Run My App

If you want to test it out, follow these steps:

1. First, make sure you have Node.js installed on your machine.
2. Clone my repository and navigate to the project directory:
   ```bash
   cd e-commerce-app
   ```
3. Install the required dependencies:
   ```bash
   npm install
   ```
4. Start the application:
   ```bash
   npx expo start
   ```
5. From the Expo CLI, choose how you want to view it:
   - Press `a` to open my app in an Android Emulator (make sure Android Studio is running).
   - Press `i` to open it in an iOS Simulator (if you're on a Mac with Xcode).
   - Press `w` to spin it up in your web browser.
   - Alternatively, scan the QR code using the Expo Go app on your physical phone!

## Known Limitations

There are a few things I haven't fully implemented yet:

- **Mocked Checkout**: If you hit the checkout button, you'll just see a friendly alert. It doesn't actually process your card details or clear your shopping cart yet.
- **In-Memory State**: My cart data lives in React Context memory right now. That means if you totally close the app or refresh the browser, your cart will reset.
- **Basic Error Boundaries**: If a fetch request fails, I handle the error directly on that specific screen rather than pushing it to a massive, global generic error screen.

## My Future Plans

If I were to expand this further, here is what I would tackle next:

- **State Persistence**: I'd hook up `AsyncStorage` (or `zustand`'s persist middleware) so you don't lose your cart items when you close the app.
- **Pagination and Infinite Scrolling**: Right now I fetch a chunk of products at once, but adding a neat load-on-scroll feature would improve performance significantly.
- **Advanced State Management**: As soon as I start adding things like User Accounts or an Order History, I'll probably migrate from Context to Zustand or Redux Toolkit.
- **Testing**: I plan to write some unit tests with Jest for models and services, and perhaps component tests with React Native Testing Library.
- **Animations**: Adding proper layout animations specifically for when an item is added or swiped from the cart would make it feel so much more premium.

Feel free to poke around my code and check it out!
