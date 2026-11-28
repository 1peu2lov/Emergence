CREATE TABLE IF NOT EXISTS inventory (
  product_id TEXT NOT NULL,
  size TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 0 CHECK (quantity >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (product_id, size)
);

INSERT INTO inventory (product_id, size, quantity)
VALUES
  ('fragment-1', 'S', 10),
  ('fragment-1', 'M', 10),
  ('fragment-1', 'L', 10),
  ('fragment-1', 'XL', 10),
  ('fragment-2', 'S', 10),
  ('fragment-2', 'M', 10),
  ('fragment-2', 'L', 10),
  ('fragment-2', 'XL', 10)
ON CONFLICT (product_id, size) DO NOTHING;
