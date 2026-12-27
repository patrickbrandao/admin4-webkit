

	// Registrar funcoes de callback
	cm_register_object_callback('jitem', jitem_component_get);
	cm_register_reply_callback('jitem', jitem_reply);
	cm_register_clean_callback('jitem', jitem_clean);
	cm_register_cleanup_callback('jitem', jitem_cleanup);

