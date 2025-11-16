"use client";

import { useState } from "react";
import Card from "@/components/Card";
import Button from "@/components/Button";
import Icon from "@/components/Icon";
import Field from "@/components/Field";
import Select from "@/components/Select";

interface Agent {
    id: number;
    name: string;
}

interface AdvancedImportModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: any) => Promise<void>;
    agents: Agent[];  // To populate agent dropdown
    loading?: boolean;
}

const AdvancedImportModal: React.FC<AdvancedImportModalProps> = ({
    isOpen,
    onClose,
    onSubmit,
    agents = [],
    loading = false
}) => {
    const [formData, setFormData] = useState({
        nickname: '',
        phone_number: '',
        import_type: 'inbound', // Default to inbound
        agent_id: '',           // For inbound: agent selection
        termination_uri: '',
        sip_username: '',
        sip_password: ''
    });
    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
    };

    const validateForm = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.nickname.trim()) newErrors.nickname = 'Nickname required';
        if (!formData.phone_number.trim()) newErrors.phone_number = 'Phone number required';

        if (formData.import_type === 'inbound') {
            if (!formData.agent_id) newErrors.agent_id = 'Agent is required';
        } else if (formData.import_type === 'outbound') {
            if (!formData.termination_uri.trim()) newErrors.termination_uri = 'Termination URI required';
            if (!formData.sip_username.trim()) newErrors.sip_username = 'SIP Username required';
            if (!formData.sip_password.trim()) newErrors.sip_password = 'SIP Password required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;

        try {
            await onSubmit(formData);
            setFormData({
                nickname: '',
                phone_number: '',
                import_type: 'inbound',
                agent_id: '',
                termination_uri: '',
                sip_username: '',
                sip_password: ''
            });
            setErrors({});
        } catch (err) {
            console.error('Submit failed:', err);
        }
    };

    const handleClose = () => {
        setFormData({
            nickname: '',
            phone_number: '',
            import_type: 'inbound',
            agent_id: '',
            termination_uri: '',
            sip_username: '',
            sip_password: ''
        });
        setErrors({});
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <Card className="w-full max-w-lg mx-4">
                <div className="p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-full bg-primary-01/10 flex items-center justify-center">
                            <Icon name="phone" className="w-5 h-5 text-primary-01" />
                        </div>
                        <div>
                            <h3 className="text-lg font-medium text-t-primary">Advanced Import Phone Number</h3>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Field
                            label="Nickname"
                            placeholder="Enter nickname"
                            value={formData.nickname}
                            onChange={e => handleInputChange('nickname', e.target.value)}
                        />
                        {errors.nickname && <p className="text-red-500 text-sm">{errors.nickname}</p>}

                        <Field
                            label="Phone Number"
                            placeholder="Enter phone number"
                            value={formData.phone_number}
                            onChange={e => handleInputChange('phone_number', e.target.value)}
                        />
                        {errors.phone_number && <p className="text-red-500 text-sm">{errors.phone_number}</p>}

                        <label className="block text-sm font-medium text-t-primary mb-2">Import Type</label>
                        <Select
                            value={
                                formData.import_type === 'inbound'
                                    ? { id: 1, name: 'Inbound', code: 'inbound' }
                                    : { id: 2, name: 'Outbound', code: 'outbound' }
                            }
                            onChange={option => handleInputChange('import_type', option.code || 'inbound')}
                            options={[
                                { id: 1, name: 'Inbound', code: 'inbound' },
                                { id: 2, name: 'Outbound', code: 'outbound' }
                            ]}
                        />

                        {/* Inbound: Agent Select */}
                        {formData.import_type === 'inbound' && (
                            <>
                                <label className="block text-sm font-medium text-t-primary">Agent</label>
                                <Select
                                    value={agents.find(a => a.id.toString() === formData.agent_id) || null}
                                    onChange={option => handleInputChange('agent_id', option.id.toString())}
                                    options={agents.map(a => ({ id: a.id, name: a.name }))}
                                    placeholder="Select Agent"
                                />
                                {errors.agent_id && <p className="text-red-500 text-sm">{errors.agent_id}</p>}
                            </>
                        )}

                        {/* Outbound: SIP fields */}
                        {formData.import_type === 'outbound' && (
                            <>
                                <Field
                                    label="Termination URI"
                                    placeholder="Enter Termination URI"
                                    value={formData.termination_uri}
                                    onChange={e => handleInputChange('termination_uri', e.target.value)}
                                />
                                {errors.termination_uri && <p className="text-red-500 text-sm">{errors.termination_uri}</p>}

                                <Field
                                    label="SIP Trunk Username"
                                    placeholder="Enter SIP username"
                                    value={formData.sip_username}
                                    onChange={e => handleInputChange('sip_username', e.target.value)}
                                />
                                {errors.sip_username && <p className="text-red-500 text-sm">{errors.sip_username}</p>}

                                <Field
                                    label="SIP Trunk Password"
                                    type="password"
                                    placeholder="Enter SIP password"
                                    value={formData.sip_password}
                                    onChange={e => handleInputChange('sip_password', e.target.value)}
                                />
                                {errors.sip_password && <p className="text-red-500 text-sm">{errors.sip_password}</p>}
                            </>
                        )}

                        <div className="flex gap-3 pt-4">
                            <Button type="button" isStroke onClick={handleClose} className="flex-1" disabled={loading}>
                                Cancel
                            </Button>
                            <Button type="submit" className="flex-1" disabled={loading}>
                                {loading ? 'Submitting...' : 'Submit'}
                            </Button>
                        </div>
                    </form>
                </div>
            </Card>
        </div>
    );
};

export default AdvancedImportModal;
