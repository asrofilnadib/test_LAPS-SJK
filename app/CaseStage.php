<?php

namespace App;

enum CaseStage: string
{
    case Registration = 'registration';
    case Mediation = 'mediation';
    case Adjudication = 'adjudication';
    case Decision = 'decision';
    case Completed = 'completed';

    public function label(): string
    {
        return match ($this) {
            self::Registration => 'Registrasi',
            self::Mediation => 'Mediasi',
            self::Adjudication => 'Adjudikasi',
            self::Decision => 'Putusan',
            self::Completed => 'Selesai',
        };
    }

    public function order(): int
    {
        return match ($this) {
            self::Registration => 1,
            self::Mediation => 2,
            self::Adjudication => 3,
            self::Decision => 4,
            self::Completed => 5,
        };
    }

    public function next(): ?self
    {
        return match ($this) {
            self::Registration => self::Mediation,
            self::Mediation => self::Adjudication,
            self::Adjudication => self::Decision,
            self::Decision => self::Completed,
            self::Completed => null,
        };
    }

    /**
     * @return list<array{value: string, label: string}>
     */
    public static function options(): array
    {
        return array_map(
            fn (self $stage) => ['value' => $stage->value, 'label' => $stage->label()],
            self::cases(),
        );
    }
}
