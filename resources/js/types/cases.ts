export type StageOption = {
    value: string;
    label: string;
};

export type CaseHistory = {
    id: number;
    from_stage: string;
    from_stage_label: string;
    to_stage: string;
    to_stage_label: string;
    notes: string;
    created_at: string | null;
};

export type LegalCaseRow = {
    id: number;
    case_number: string;
    title: string;
    stage: string;
    stage_label: string;
    pic: string;
    allowed_stages: StageOption[];
    histories: CaseHistory[];
};

export type CasesIndexPageProps = {
    cases: LegalCaseRow[];
    stageOptions: StageOption[];
    flash: {
        success?: string | null;
    };
};