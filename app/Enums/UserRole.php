<?php

namespace App\Enums;

enum UserRole: string
{
    case Requester = 'requester';
    case Approver = 'approver';
    case VenueManager = 'venue_manager';
    case EquipmentCustodian = 'equipment_custodian';
    case Dispatcher = 'dispatcher';
    case FleetManager = 'fleet_manager';
    case Administrator = 'administrator';

    public function label(): string
    {
        return match ($this) {
            self::Requester => 'Requester',
            self::Approver => 'Approver',
            self::VenueManager => 'Venue Manager',
            self::EquipmentCustodian => 'Equipment Custodian',
            self::Dispatcher => 'Dispatcher',
            self::FleetManager => 'Fleet Manager',
            self::Administrator => 'Administrator',
        };
    }
}
