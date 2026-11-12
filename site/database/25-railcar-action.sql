CREATE TYPE railcar_action_activation AS ENUM ('toggle', 'single');

CREATE TABLE railcar_action (
	id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

	action TEXT,
	name TEXT,
	detail TEXT,

	activation railcar_action_activation,
	dcc_function_number INT,

	order_index INT,

	railcar_id UUID CONSTRAINT railcar__actions REFERENCES railcar (id)
);
