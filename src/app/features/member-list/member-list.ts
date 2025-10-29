import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from "@angular/common";
import { Router, RouterLink } from "@angular/router";
import { MemberService } from "../../core/services/member";
import { AuthService } from "../../core/services/auth";
import { Member, MEMBER_STATUS_OPTIONS, MEMBER_TYPE_OPTIONS } from "../../core/models/member.model";
import { FormsModule } from '@angular/forms'; // ✅ ADICIONAR FormsModule

@Component({
  selector: 'app-member-list',
  imports: [CommonModule, FormsModule], // ✅ ADICIONAR FormsModule
  templateUrl: './member-list.html',
  styleUrl: './member-list.scss'
})
export class MemberListComponent implements OnInit {

  private memberService = inject(MemberService);
  private authService = inject(AuthService);
  private router = inject(Router);

  members: Member[] = [];
  filteredMembers: Member[] = [];
  isLoading = false;
  searchTerm = '';
  statusFilter = '';
  typeFilter = '';

  readonly statusOptions = MEMBER_STATUS_OPTIONS;
  readonly typeOptions = MEMBER_TYPE_OPTIONS;

  ngOnInit(): void {
    this.loadMembers();
  }

  loadMembers(): void {
    this.isLoading = true;
    this.memberService.getAllMembers().subscribe({
      next: (members) => {
        this.members = members;
        this.filteredMembers = members;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar membros:', err);
        this.isLoading = false;
      }
    });
  }

  searchMembers(): void {
    if (this.searchTerm.trim()) {
      this.memberService.searchMembers(this.searchTerm).subscribe({
        next: (members) => {
          this.filteredMembers = members;
          this.applyFilters();
        },
        error: (err) => {
          console.error('Erro na busca:', err);
          this.filteredMembers = [];
        }
      });
    } else {
      this.filteredMembers = [...this.members];
      this.applyFilters();
    }
  }

  applyFilters(): void {
    let filtered = [...this.members];

    // Aplicar filtro de busca local se não estiver usando busca por API
    if (this.searchTerm.trim()) {
      filtered = filtered.filter(member =>
        member.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        member.email.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }

    if (this.statusFilter) {
      filtered = filtered.filter(member => member.status === this.statusFilter);
    }

    if (this.typeFilter) {
      filtered = filtered.filter(member => member.memberType === this.typeFilter);
    }

    this.filteredMembers = filtered;
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.statusFilter = '';
    this.typeFilter = '';
    this.filteredMembers = [...this.members];
  }

  getStatusLabel(status: string): string {
    return this.statusOptions.find(opt => opt.value === status)?.label || status;
  }

  getTypeLabel(type: string): string {
    return this.typeOptions.find(opt => opt.value === type)?.label || type;
  }

  editMember(member: Member): void {
    this.router.navigate(['/members/edit', member.id]);
  }

  deleteMember(member: Member): void {
    if (confirm(`Tem certeza que deseja excluir o membro ${member.name}?`)) {
      this.memberService.deleteMember(member.id).subscribe({
        next: () => {
          this.loadMembers();
        },
        error: (err) => {
          console.error('Erro ao excluir membro:', err);
          alert('Erro ao excluir membro');
        }
      });
    }
  }

  goToCreate(): void {
    this.router.navigate(['/members/create']);
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}
