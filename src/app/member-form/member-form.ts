import {Component, inject, OnInit} from '@angular/core';
import {CommonModule} from "@angular/common";
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {MemberService} from "../core/services/member";
import {AuthService} from "../core/services/auth";
import {ActivatedRoute, Router} from "@angular/router";
import {
  BRAZILIAN_STATES,
  GENDER_OPTIONS,
  MARITAL_STATUS_OPTIONS,
  MEMBER_STATUS_OPTIONS,
  MEMBER_TYPE_OPTIONS, MemberRequest, MemberStatus
} from "../core/models/member.model";
import {MemberType} from "@angular/compiler-cli";

@Component({
  selector: 'app-member-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './member-form.html',
  styleUrl: './member-form.scss'
})
export class MemberFormComponent implements OnInit { // ✅ Nome correto: MemberFormComponent

  private fb = inject(FormBuilder);
  private memberService = inject(MemberService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  memberForm!: FormGroup;
  isEditMode = false;
  memberId: number | null = null;
  isLoading = false;
  errorMessage: string | null = null;

  // Opções para os selects
  readonly genderOptions = GENDER_OPTIONS;
  readonly maritalStatusOptions = MARITAL_STATUS_OPTIONS;
  readonly memberStatusOptions = MEMBER_STATUS_OPTIONS;
  readonly memberTypeOptions = MEMBER_TYPE_OPTIONS;
  readonly states = BRAZILIAN_STATES;

  ngOnInit(): void {
    this.initializeForm();
    this.checkEditMode();
  }

  private initializeForm(): void {
    this.memberForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]],
      birthDate: ['', [Validators.required]],
      gender: ['', [Validators.required]],
      maritalStatus: ['', [Validators.required]],
      address: [''],
      neighborhood: [''],
      city: [''],
      state: [''],
      status: [MemberStatus.ACTIVE, [Validators.required]],
      memberType: [MemberType.MEMBER, [Validators.required]],
      baptismDate: [''],
      baptismPlace: [''],
      observations: ['']
    });
  }

  private checkEditMode(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.memberId = +id;
      this.loadMemberData(this.memberId);
    }
  }

  private loadMemberData(id: number): void {
    this.isLoading = true;
    this.memberService.getMemberById(id).subscribe({
      next: (member) => {
        this.memberForm.patchValue({
          name: member.name,
          email: member.email,
          phone: member.phone,
          birthDate: member.birthDate,
          gender: member.gender,
          maritalStatus: member.maritalStatus,
          address: member.address,
          neighborhood: member.neighborhood,
          city: member.city,
          state: member.state,
          status: member.status,
          memberType: member.memberType,
          baptismDate: member.baptismDate,
          baptismPlace: member.baptismPlace,
          observations: member.observations
        });
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar membro:', err);
        this.errorMessage = 'Erro ao carregar dados do membro';
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
    this.errorMessage = null;

    if (this.memberForm.invalid) {
      this.markAllFieldsAsTouched();
      return;
    }

    this.isLoading = true;

    const formValue = this.memberForm.value;
    const memberData: MemberRequest = {
      name: formValue.name,
      email: formValue.email,
      phone: formValue.phone,
      birthDate: formValue.birthDate,
      gender: formValue.gender,
      maritalStatus: formValue.maritalStatus,
      address: formValue.address,
      neighborhood: formValue.neighborhood,
      city: formValue.city,
      state: formValue.state,
      status: formValue.status,
      memberType: formValue.memberType,
      baptismDate: formValue.baptismDate,
      baptismPlace: formValue.baptismPlace,
      observations: formValue.observations
    };

    const operation = this.isEditMode
        ? this.memberService.updateMember(this.memberId!, memberData)
        : this.memberService.createMember(memberData);

    operation.subscribe({
      next: (response) => {
        this.isLoading = false;
        const message = this.isEditMode
            ? 'Membro atualizado com sucesso!'
            : 'Membro cadastrado com sucesso!';
        alert(message);
        this.router.navigate(['/members']);
      },
      error: (err) => {
        this.isLoading = false;
        console.error('Erro ao salvar membro:', err);

        if (err.status === 409) {
          this.errorMessage = 'Já existe um membro com este email.';
        } else if (err.status === 400) {
          this.errorMessage = 'Dados inválidos. Verifique as informações.';
        } else {
          this.errorMessage = 'Erro ao salvar membro. Tente novamente.';
        }
      }
    });
  }

  private markAllFieldsAsTouched(): void {
    Object.keys(this.memberForm.controls).forEach(key => {
      this.memberForm.get(key)?.markAsTouched();
    });
  }

  goBack(): void {
    this.router.navigate(['/members']);
  }

  // Getters para facilitar o acesso no template
  get name() { return this.memberForm.get('name'); }
  get email() { return this.memberForm.get('email'); }
  get phone() { return this.memberForm.get('phone'); }
  get birthDate() { return this.memberForm.get('birthDate'); }
  get gender() { return this.memberForm.get('gender'); }
  get maritalStatus() { return this.memberForm.get('maritalStatus'); }
  get status() { return this.memberForm.get('status'); }
  get memberType() { return this.memberForm.get('memberType'); }
}