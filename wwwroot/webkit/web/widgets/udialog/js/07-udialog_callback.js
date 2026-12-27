

	// Registrar funcoes de callback
	cm_register_object_callback('udialog', udialog_component_get);
	cm_register_reply_callback('udialog', udialog_reply);
	cm_register_clean_callback('udialog', udialog_clean);
	cm_register_cleanup_callback('udialog', udialog_cleanup);

