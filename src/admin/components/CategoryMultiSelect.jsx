import { HiCheck } from 'react-icons/hi2';

// Multi-select for product categories. A product can belong to any number of
// categories and is listed under every one of them on the storefront.
//
// `value` is the ordered list of selected category ids — the FIRST one is the
// product's primary category (used for breadcrumbs, the card label and the
// image folder). Toggling a chip adds/removes it; nothing is lost when other
// chips change, so existing assignments stay visible and editable.
export default function CategoryMultiSelect({ categories, value, onChange, loading = false }) {
  const selected = new Set(value);
  const primaryId = value[0];

  const toggle = (id) => {
    onChange(selected.has(id) ? value.filter((v) => v !== id) : [...value, id]);
  };

  // Categories a product is still linked to but that are no longer returned by
  // the public list (e.g. hidden ones). Keep them visible so saving the form
  // never silently drops an assignment the administrator cannot see.
  const known = new Set(categories.map((c) => c.id));
  const orphanIds = value.filter((id) => !known.has(id));

  return (
    <fieldset>
      <legend className="mb-1.5 block text-xs font-medium text-brown">
        Categories (Optional)
        <span className="ml-1 font-normal text-text/50">— select every category this product belongs to</span>
      </legend>

      {loading ? (
        <p className="text-xs text-text/50">Loading categories…</p>
      ) : categories.length === 0 && orphanIds.length === 0 ? (
        <p className="text-xs text-text/50">No categories yet. Create one under Categories first.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const isOn = selected.has(category.id);
            return (
              <label
                key={category.id}
                className={`inline-flex min-h-9 cursor-pointer select-none items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-gold ${
                  isOn ? 'border-gold bg-gold/10 text-brown' : 'border-border bg-white text-text/70 hover:border-gold/60'
                }`}
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={isOn}
                  onChange={() => toggle(category.id)}
                />
                {isOn && <HiCheck aria-hidden="true" className="text-gold" />}
                {category.name}
                {isOn && category.id === primaryId && value.length > 1 && (
                  <span className="rounded bg-gold px-1.5 py-px text-[9px] font-semibold uppercase tracking-wide text-white">
                    Primary
                  </span>
                )}
              </label>
            );
          })}
          {orphanIds.map((id) => (
            <label
              key={id}
              className="inline-flex min-h-9 cursor-pointer select-none items-center gap-1.5 rounded-full border border-gold bg-gold/10 px-3.5 py-1.5 text-xs font-medium text-brown"
            >
              <input type="checkbox" className="sr-only" checked onChange={() => toggle(id)} />
              <HiCheck aria-hidden="true" className="text-gold" />
              Category #{id} (hidden)
            </label>
          ))}
        </div>
      )}

      {value.length > 1 && (
        <p className="mt-2 text-xs text-text/50">
          This product will appear under all {value.length} selected categories. The first one selected is its primary
          category.
        </p>
      )}
    </fieldset>
  );
}
