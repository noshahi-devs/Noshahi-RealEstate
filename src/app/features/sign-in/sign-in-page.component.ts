import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, ParamMap, Router, RouterLink } from '@angular/router';

type RoleOption = {
  label: string;
  value: string;
};

@Component({
  selector: 'app-sign-in-page',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './sign-in-page.component.html',
  styleUrl: './sign-in-page.component.scss'
})
export class SignInPageComponent {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly roles: RoleOption[] = [
    { label: 'Buyer', value: 'buyer' },
    { label: 'Agent', value: 'agent' },
    { label: 'Admin', value: 'admin' },
    { label: 'Seller', value: 'seller' }
  ];

  protected readonly selectedRole = signal('buyer');
  protected readonly email = signal('');
  protected readonly password = signal('');

  constructor() {
    this.route.queryParamMap.subscribe((params: ParamMap) => {
      const role = params.get('role');
      if (role && this.roles.some((r) => r.value === role.toLowerCase())) {
        this.selectedRole.set(role.toLowerCase());
      }
    });
  }

  protected updateRole(value: string): void {
    this.selectedRole.set(value);
  }

  protected signIn(event: Event): void {
    event.preventDefault();
    const role = this.selectedRole();
    if (role === 'admin') {
      this.router.navigate(['/admin']);
      return;
    }
    if (role === 'seller') {
      this.router.navigate(['/seller']);
      return;
    }
    this.router.navigate(['/dashboard'], { queryParams: { role } });
  }
}
