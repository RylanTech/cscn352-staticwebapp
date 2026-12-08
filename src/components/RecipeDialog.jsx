import { useEffect, useRef } from 'react';

export default function RecipeDialog({ pizza, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (pizza && !dialog.open) dialog.showModal();
    if (!pizza && dialog.open) dialog.close();
  }, [pizza]);

  // Clicking the backdrop (outside the dialog box) closes it.
  const handleClick = (event) => {
    if (event.target !== ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      ref.current.close();
    }
  };

  return (
    <dialog id="recipe-dialog" ref={ref} aria-labelledby="recipe-title" onClick={handleClick} onClose={onClose}>
      <button className="close-dialog" aria-label="Close pizza details" onClick={() => ref.current.close()}>×</button>
      <p className="eyebrow">FROM OUR OVENS TO YOUR ORBIT</p>
      <h2 id="recipe-title">{pizza?.title}</h2>
      <p id="recipe-description">{pizza?.description}</p>
      <h3>What’s on board</h3>
      <ul id="recipe-ingredients">
        {pizza?.ingredients.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <p className="dialog-note">Explore our signature pizzas here. For orders and ingredient questions, visit your local Stellar Pizza kitchen.</p>
      <button className="button close-action" onClick={() => ref.current.close()}>Back to the menu <span>↗</span></button>
    </dialog>
  );
}
