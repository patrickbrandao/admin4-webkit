

	// Registrar funcoes de callback
	cm_register_object_callback('jslider', jslider_component_get);
	cm_register_reply_callback('jslider', jslider_reply);
	cm_register_clean_callback('jslider', jslider_clean);
	cm_register_cleanup_callback('jslider', jslider_cleanup);

