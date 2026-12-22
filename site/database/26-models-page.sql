CREATE VIEW railcar_model_preview AS
	SELECT
		railcar_model.id,
		railcar_model.name,
		railcar_model.uic_identifier,

		(
			SELECT JSON_AGG(capture.id::TEXT ORDER BY capture.captured DESC)::TEXT
			FROM capture
				INNER JOIN railcar ON railcar.id = capture.railcar_id
			WHERE railcar.model_id = railcar_model.id
		) AS last_captures,

		(
			SELECT COUNT(*)
			FROM railcar
			WHERE railcar.model_id = railcar_model.id
		) AS count,

		(
			SELECT COALESCE(SUM(railcar.sale_price), 0)
			FROM railcar
			WHERE railcar.model_id = railcar_model.id
		) AS total_value
	FROM
		railcar_model
	ORDER BY total_value DESC;
