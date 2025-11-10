This README is work in progress...

# What I learned

To test a react application we can use Vitest, which seems very similiar to Jest but useful in a Vite environment. But to complement that, and to replicate what an end-use would interact with our app we also need jsdom and React-Testing-Library + React + jest-dom + user-event as dev dependencies.

In the test file of Shop component I tested if the loading screen appears and then the expected content is shown after the fetching is done, I did this with a couple of things:

- Used an async callback as the argument of it(), so I could use await in waitFoElementToBeRemoved, THEN I used getByRole for the expected elements
- I had to mock the child component (ProductCard), to simulate its call. Since I passed an array of two mocked products as the response of the mocked json(), I used toHaveBeenCalledTimes(2)
- The mocked component use an MockInput fn, that is a mock function, each times the mocked comp is called that fn is executed, this way I can keep track of number of calls of the child component.

I also created a test for the error response:

- I use if(!response.ok) in the code, so I resolved the promise with a response of ok: false, that way the error is triggered and I expected a paragraph with the error message to be rendered.
  The same way, I used a ok: true for the test that render the actual content.
- To ahieve this I had to mock the fetch function to act the way I wanted (resolved ok -> I have the products, resolved !ok -> I have an error message)

When I have to test useOutletContext I need to:

- Call the component that use it inside the test render function, that component gets context from Outlet
- So I create a Wrapper component that renders Outlet with context={the values I need}
- I create a 'copy' of the browser router object with createRoutesStab: useful for components that are required to be rendered in context of React Router app. This function creates that context to test components in isolation
- I render(<Stub initialEntries{['/cart']} />); after I pass ContextWrapper as parent component and the actual component that uses the context as childern route. useOutletContext will be called with the passed context.

ALTERNATIVE WITHOUT STUB - The logic behind is very similiar: we create context and render route logic

1. Create a Wrapper component that have state and passes it in the returned Outlet in the context property
2. render MemoryRouter with initialEntries as ['/pathOfChildComponent'] that wraps the routes in the same way the actual app does: path='/' element=TestComponent child: path='/cart' element=ChildThatUsesContext
3. This way we have a component that creates context and gives it to outlet and then we pass as Outlet (children route) the child component that uses context, context that we can control for test cases

What I udnerstood

- It's very important to focus on what I'm testing, if it's a component I need to test if it renders as expected and if there is interaction what changes. It helps to think about everything that happens in that component and test each functionality.

- If it's a function I test the logic by giving the inputs it expetcs and then I expects certain output based on the logic inside the function.

- If a child component get props like state and setState functions, I can test that component in isolation by giving myself those props, then I can also test the parent component, simulating an interaction of the user and checking how the DOM changes. I can mock the child components if needed, so I can render only what I actually need for the test (e.g. 'does the I return by the mocked child text render the way I expect?').

- when I need to test component with Link, useNavigate, useOutletContext I can use MemoryRouter/Stub (basic hooks)
- when I need to test loader, action, errorElement I need to use router = createMemoryRouter(routes, {initialEntries}) with a RouterProvider router={router} (complete router)

- throw new Response() serve anche a segnalare un errore a React Router (Fetch API), inoltre equivale a Promise.reject(new Response()), solo che throw ferma anche l'esecuzione della funzione
