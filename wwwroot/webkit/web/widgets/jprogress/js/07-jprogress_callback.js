

	// Registrar funcoes de callback
	cm_register_object_callback('jprogress', jprogress_component_get);
	cm_register_reply_callback('jprogress', jprogress_reply);
	cm_register_clean_callback('jprogress', jprogress_clean);
	cm_register_cleanup_callback('jprogress', jprogress_cleanup);

