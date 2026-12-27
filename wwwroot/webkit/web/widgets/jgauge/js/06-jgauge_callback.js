

	// Registrar funcoes de callback
	cm_register_object_callback('jgauge', jgauge_component_get);
	cm_register_reply_callback('jgauge', jgauge_reply);
	cm_register_clean_callback('jgauge', jgauge_clean);
	cm_register_cleanup_callback('jgauge', jgauge_cleanup);

