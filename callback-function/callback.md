# JavaScript Callbacks - Deep Explanation

## 1. The Core Idea: Card vs Cook

A function name by itself is NOT running the function.
It is just the recipe card.

```javascript
sayGoodbye; // THE CARD - not cooked, not running
sayGoodbye(); // COOK NOW - run it immediately
```

Rule:

- No `()` = The Card (the function itself)
- With `()` = Cook Now (call / run the function)

This rule works for every function.

## 2. What Is A Callback?

A callback is a function card that you hand to another function,
so that other function can cook it later.

In simple words:

> Callback = I give you a card, YOU cook it later.

You do NOT cook it yourself when you hand it over.

## 3. Example Code

```javascript
const sayGoodbye = () => console.log('Goodbye!');

const sayHello = (name, callback) => {
  console.log(`Hello, ${name}!`);
  callback();
};

sayHello('Ada', sayGoodbye);
```

Output:

```
Hello, Ada!
Goodbye!
```

## 4. Step-By-Step Trace (The Movie Frames)

### Frame 1: Hand Over The Card

```javascript
sayHello('Ada', sayGoodbye);
```

- `"Ada"` goes into `name`
- `sayGoodbye` goes into `callback`
- `sayGoodbye` has NO `()`, so it is THE CARD
- Goodbye is NOT printed yet

### Frame 2: Go Inside sayHello

```javascript
const sayHello = (name, callback) => {
  console.log(`Hello, ${name}!`); // Line 1
  callback(); // Line 2
};
```

Inside, `callback` is now holding the `sayGoodbye` card.

### Frame 3: Line 1 Runs First

```javascript
console.log(`Hello, Ada!`);
```

Screen:

```
Hello, Ada!
```

### Frame 4: Line 2 Runs Second

```javascript
callback();
```

`callback()` means cook the card now.
It is the same as `sayGoodbye()`.

Screen:

```
Hello, Ada!
Goodbye!
```

Conclusion: `sayHello` cooked the card INSIDE, AFTER Hello.

## 5. Why Callbacks Are Powerful

`sayHello` does not know in advance what card you will give it.
It just cooks whatever card you hand it.

```javascript
const sayWelcome = () => console.log('Welcome!');

sayHello('Jon', sayWelcome);
```

Output:

```
Hello, Jon!
Welcome!
```

Same `sayHello` function, different card, different result.

- Give it `sayGoodbye` card -> prints `Goodbye!` second
- Give it `sayWelcome` card -> prints `Welcome!` second

## 6. Common Mistake

Wrong:

```javascript
sayHello('Ada', sayGoodbye());
```

This cooks Goodbye immediately, BEFORE Hello.
You are handing the cooked food, not the card.

Correct:

```javascript
sayHello('Ada', sayGoodbye);
```

This hands THE CARD.
`sayHello` will cook it later with `callback()`.

## 7. Summary Rules To Remember

1. `sayGoodbye` = THE CARD
2. `sayGoodbye()` = COOK NOW
3. `sayHello("Ada", sayGoodbye)` = Hand the card, do not cook it
4. `callback()` inside = The other function cooks it later
5. Callback = I give you a card, YOU cook it later
