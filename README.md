# Checkbox List

A lightweight, accessible **React** component that allows users to select multiple checkbox from a list. It features dynamic state management and a UI to display selected items in real-time.

## Live Demo

**Check out the live version of this project here:** [avicious.github.io/checkbox-list/](https://avicious.github.io/checkbox-list/)

## Features

- **Real-time Selection:** Selected items appear instantly as chips above the list.
- **Controlled Inputs:** Checkboxes are tied to the component state for UI consistency.
- **Accessible:** Uses semantic HTML (`<label>`, `<section>`, `id`) for screen reader compatibility.
- **Functional State Updates:** Uses the functional update pattern in `useState` to prevent race conditions.

## How It Works

The component operates as a **controlled selection list**. Here is the step-by-step breakdown of the data flow:

### 1. Data Initialization

The list of languages is stored in a constant `LIST_DATA`. Each object contains a unique `id` (used for HTML `id` attributes) and a `value` (used for the checkbox label and the state value).

### 2. State Management

We use the `useState` hook to maintain an array called `checkedList`.

- **Initial State:** An empty array `[]`.
- **Update Logic:** When a user interacts with a checkbox, the `handleSelect` function triggers.

### 3. Event Handling (`handleSelect`)

The handler extracts two key properties from the event:

- `value`: The name of the language (e.g., "JavaScript").
- `checked`: A boolean indicating if the box was just checked or unchecked.

Using the **functional update pattern**, the state is updated based on its previous value:

- **If Checked:** The new value is appended to the array using the spread operator: `[...prev, value]`.
- **If Unchecked:** The value is removed using `.filter()`, creating a new array that excludes the unchecked item.

### 4. Reactive Rendering

React automatically re-renders the component whenever `checkedList` changes:

- **The Selected Section:** Maps over `checkedList` to render a "chip" for every selected item.
- **The Checkbox Section:** Maps over `LIST_DATA`. Each input's `checked` prop is determined by `checkedList.includes(item.value)`, ensuring the UI stays in sync with the underlying data.

## Installation & Usage

Follow these steps to get the project running locally on your machine.

### 1. Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed.

### 2. Clone the Repository

```bash
git clone https://github.com/avicious/checkbox-list
cd checkbox-list
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Development Server

```bash
npm run dev
```
